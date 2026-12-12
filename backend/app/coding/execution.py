from __future__ import annotations

from dataclasses import dataclass, field
from threading import Lock
from typing import Any, Literal, Protocol
from uuid import uuid4

import httpx

from app.core.config import Settings, settings

MAX_SOURCE_CODE_LENGTH = 20_000
MAX_INPUT_LENGTH = 10_000
MAX_OUTPUT_LENGTH = 10_000
MAX_TEST_CASES = 6
PENDING_STATUS_IDS = {1, 2}


class ExecutionNotConfiguredError(Exception):
    pass


class ExecutionProviderError(Exception):
    pass


class SubmissionProvider(Protocol):
    @property
    def configured(self) -> bool: ...

    def create_batch(self, submissions: list[dict[str, Any]]) -> list[str]: ...

    def get_batch(self, tokens: list[str]) -> list[dict[str, Any]]: ...


@dataclass(frozen=True)
class TestCase:
    id: str
    label: str
    input: str
    expected_output: str | None
    hidden: bool = False


@dataclass
class SubmissionRecord:
    id: str
    question_id: str
    mode: Literal["run", "submit"]
    cases: list[TestCase]
    tokens: list[str]
    created_order: int
    results: list[dict[str, Any]] = field(default_factory=list)
    completed: bool = False


class Judge0Provider:
    def __init__(self, app_settings: Settings):
        self.settings = app_settings

    @property
    def configured(self) -> bool:
        return self.settings.judge0_is_configured

    def create_batch(self, submissions: list[dict[str, Any]]) -> list[str]:
        if not self.configured:
            raise ExecutionNotConfiguredError

        payload = {"submissions": submissions}
        response = self._request(
            "POST",
            "/submissions/batch",
            params={"base64_encoded": "false"},
            json=payload,
        )
        if not isinstance(response, list) or len(response) != len(submissions):
            raise ExecutionProviderError("Judge0 returned an unexpected batch response.")

        tokens = [item.get("token") for item in response if isinstance(item, dict)]
        if len(tokens) != len(submissions) or any(not isinstance(token, str) or not token for token in tokens):
            raise ExecutionProviderError("Judge0 could not create every test submission.")
        return tokens

    def get_batch(self, tokens: list[str]) -> list[dict[str, Any]]:
        if not self.configured:
            raise ExecutionNotConfiguredError
        if not tokens:
            return []

        response = self._request(
            "GET",
            "/submissions/batch",
            params={
                "tokens": ",".join(tokens),
                "base64_encoded": "false",
                "fields": "token,stdout,stderr,compile_output,message,time,memory,status",
            },
        )
        if isinstance(response, dict):
            submissions = response.get("submissions")
        else:
            submissions = response
        if not isinstance(submissions, list):
            raise ExecutionProviderError("Judge0 returned an unexpected status response.")
        return submissions

    def _request(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, str],
        json: dict[str, Any] | None = None,
    ) -> Any:
        base_url = self.settings.judge0_base_url.rstrip("/")
        headers = {"Accept": "application/json"}
        auth_token = self.settings.judge0_auth_token_value
        if auth_token:
            headers["X-Auth-Token"] = auth_token

        try:
            with httpx.Client(
                timeout=self.settings.judge0_request_timeout_seconds,
                follow_redirects=False,
                trust_env=False,
            ) as client:
                response = client.request(
                    method,
                    f"{base_url}{path}",
                    params=params,
                    headers=headers,
                    json=json,
                )
                response.raise_for_status()
                return response.json()
        except (httpx.RequestError, httpx.HTTPStatusError, ValueError) as error:
            raise ExecutionProviderError("Judge0 is unavailable or returned an invalid response.") from error


def _limited_text(value: Any) -> str | None:
    if not isinstance(value, str):
        return None
    if len(value) <= MAX_OUTPUT_LENGTH:
        return value
    return value[:MAX_OUTPUT_LENGTH] + "\n[output truncated]"


def _execution_time(value: Any) -> float | None:
    try:
        return float(value) if value is not None else None
    except (TypeError, ValueError):
        return None


def _memory_usage_kb(value: Any) -> int | None:
    if isinstance(value, bool):
        return None
    try:
        return int(value) if value is not None else None
    except (TypeError, ValueError):
        return None


class CodingExecutionService:
    def __init__(
        self,
        app_settings: Settings = settings,
        provider: SubmissionProvider | None = None,
    ):
        self.settings = app_settings
        self.provider = provider or Judge0Provider(app_settings)
        self._records: dict[str, SubmissionRecord] = {}
        self._next_order = 0
        self._lock = Lock()

    @property
    def configured(self) -> bool:
        return self.provider.configured

    def execution_status(self) -> dict[str, Any]:
        return {
            "configured": self.configured,
            "provider": "Judge0 CE" if self.configured else None,
            "message": None
            if self.configured
            else "Code execution is not configured. You can still edit and save local drafts.",
        }

    def create_submission(
        self,
        question: dict[str, Any],
        code: str,
        mode: Literal["run", "submit"],
        custom_input: str,
    ) -> dict[str, Any]:
        if not self.configured:
            raise ExecutionNotConfiguredError
        if len(code) > MAX_SOURCE_CODE_LENGTH:
            raise ValueError("Source code exceeds the 20,000 character limit.")
        if len(custom_input) > MAX_INPUT_LENGTH:
            raise ValueError("Custom input exceeds the 10,000 character limit.")

        if mode == "run":
            cases = [
                TestCase(
                    id="custom-input",
                    label="Custom input",
                    input=custom_input,
                    expected_output=None,
                )
            ]
        else:
            cases = [
                TestCase(
                    id=test_case["id"],
                    label=test_case["label"],
                    input=test_case["input"],
                    expected_output=test_case["expected_output"],
                )
                for test_case in question["public_test_cases"]
            ] + [
                TestCase(
                    id=test_case["id"],
                    label=test_case["label"],
                    input=test_case["input"],
                    expected_output=test_case["expected_output"],
                    hidden=True,
                )
                for test_case in question["hidden_test_cases"]
            ]

        if len(cases) > MAX_TEST_CASES:
            raise ValueError("Question has more test cases than the execution limit.")

        submissions = [
            self._build_provider_submission(
                code,
                test_case.input,
                test_case.expected_output,
            )
            for test_case in cases
        ]
        tokens = self.provider.create_batch(submissions)
        if len(tokens) != len(cases):
            raise ExecutionProviderError("Execution provider returned an incomplete submission batch.")

        with self._lock:
            submission_id = str(uuid4())
            self._next_order += 1
            record = SubmissionRecord(
                id=submission_id,
                question_id=question["id"],
                mode=mode,
                cases=cases,
                tokens=tokens,
                created_order=self._next_order,
            )
            self._records[submission_id] = record
            self._prune_records()

        return {
            "submission_id": submission_id,
            "question_id": record.question_id,
            "mode": record.mode,
            "status": "queued",
        }

    def get_submission(self, submission_id: str) -> dict[str, Any] | None:
        with self._lock:
            record = self._records.get(submission_id)
            if record is None:
                return None
            if record.completed:
                return self._serialize_record(record)
            tokens = list(record.tokens)

        provider_results = self.provider.get_batch(tokens)
        results_by_token = {
            item.get("token"): item for item in provider_results if isinstance(item, dict)
        }
        results = []
        all_finished = True
        for test_case, token in zip(record.cases, tokens, strict=True):
            provider_result = results_by_token.get(token)
            if provider_result is None:
                raise ExecutionProviderError("Judge0 omitted a submission status.")

            status = provider_result.get("status")
            status_id = (
                status.get("id")
                if isinstance(status, dict)
                else provider_result.get("status_id")
            )
            if not isinstance(status_id, int):
                raise ExecutionProviderError("Judge0 returned an invalid submission status.")
            if status_id in PENDING_STATUS_IDS:
                all_finished = False

            status_description = (
                status.get("description")
                if isinstance(status, dict)
                else None
            ) or ("In Queue" if status_id == 1 else "Processing" if status_id == 2 else "Finished")
            actual_output = _limited_text(provider_result.get("stdout"))
            error = (
                _limited_text(provider_result.get("compile_output"))
                or _limited_text(provider_result.get("stderr"))
                or _limited_text(provider_result.get("message"))
            )
            result = {
                "id": test_case.id,
                "label": test_case.label,
                "hidden": test_case.hidden,
                "status": status_description,
                "passed": (
                    None
                    if status_id in PENDING_STATUS_IDS or test_case.expected_output is None
                    else status_id == 3
                ),
                "execution_time": _execution_time(provider_result.get("time")),
                "memory_kb": _memory_usage_kb(provider_result.get("memory")),
                "actual_output": None if test_case.hidden else actual_output,
                "error": None if test_case.hidden else error,
            }
            if not test_case.hidden:
                result["input"] = test_case.input
                result["expected_output"] = test_case.expected_output
            results.append(result)

        with self._lock:
            current_record = self._records.get(submission_id)
            if current_record is None:
                return None
            current_record.results = results
            current_record.completed = all_finished
            return self._serialize_record(current_record)

    def _build_provider_submission(
        self,
        code: str,
        input_text: str,
        expected_output: str | None,
    ) -> dict[str, Any]:
        submission = {
            "source_code": code,
            "language_id": self.settings.judge0_java_language_id,
            "stdin": input_text,
            "cpu_time_limit": 2,
            "cpu_extra_time": 0.5,
            "wall_time_limit": 5,
            "memory_limit": 128_000,
            "enable_network": False,
        }
        if expected_output is not None:
            submission["expected_output"] = expected_output
        return submission

    def _serialize_record(self, record: SubmissionRecord) -> dict[str, Any]:
        finished_results = len(record.results) == len(record.cases) and record.completed
        public_results = [
            {key: value for key, value in result.items() if key != "hidden"}
            for result in record.results
            if not result["hidden"]
        ]
        hidden_results = [result for result in record.results if result["hidden"]]
        hidden_test_case_count = sum(test_case.hidden for test_case in record.cases)
        hidden_tests_passed = (
            all(result["passed"] is True for result in hidden_results)
            if record.mode == "submit" and finished_results
            else None
        )
        all_passed = (
            all(result["passed"] is True for result in public_results)
            and hidden_tests_passed is True
            if record.mode == "submit" and finished_results
            else None
        )
        status = "completed" if record.completed else "running"
        if not record.results:
            status = "queued"
        return {
            "submission_id": record.id,
            "question_id": record.question_id,
            "mode": record.mode,
            "status": status,
            "completed": record.completed,
            "all_passed": all_passed,
            "hidden_test_case_count": hidden_test_case_count,
            "hidden_tests_passed": hidden_tests_passed,
            "test_results": public_results,
        }

    def _prune_records(self) -> None:
        while len(self._records) > 500:
            oldest_id = min(
                self._records,
                key=lambda record_id: self._records[record_id].created_order,
            )
            del self._records[oldest_id]


execution_service = CodingExecutionService()


def get_execution_service() -> CodingExecutionService:
    return execution_service
