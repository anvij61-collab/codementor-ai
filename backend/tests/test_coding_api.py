import unittest
from typing import Any

from fastapi.testclient import TestClient

from app.api.routes.coding import get_execution_service
from app.coding.execution import CodingExecutionService, ExecutionProviderError
from app.core.config import Settings
from app.main import app


class FakeProvider:
    configured = True

    def __init__(self) -> None:
        self.submissions: list[dict[str, Any]] = []
        self.accepted = True
        self.fail_status = False
        self.status_id: int | None = None
        self.status_description: str | None = None
        self.compile_output: str | None = None

    def create_batch(self, submissions: list[dict[str, Any]]) -> list[str]:
        self.submissions = submissions
        return [f"private-token-{index}" for index in range(len(submissions))]

    def get_batch(self, tokens: list[str]) -> list[dict[str, Any]]:
        if self.fail_status:
            raise ExecutionProviderError("Judge0 is unavailable.")
        return [
            {
                "token": token,
                "status": {
                    "id": self.status_id or (3 if self.accepted else 4),
                    "description": self.status_description
                    or ("Accepted" if self.accepted else "Wrong Answer"),
                },
                "stdout": (
                    self.submissions[index].get("expected_output") or "program output"
                    if self.accepted
                    else "incorrect output"
                ),
                "stderr": None,
                "compile_output": self.compile_output,
                "message": None,
                "time": "0.001",
                "memory": 1024,
            }
            for index, token in enumerate(tokens)
        ]


class CodingApiTests(unittest.TestCase):
    def setUp(self) -> None:
        self.provider = FakeProvider()
        self.service = CodingExecutionService(
            Settings(coding_execution_provider="judge0", judge0_base_url="http://localhost:2358"),
            provider=self.provider,
        )
        app.dependency_overrides[get_execution_service] = lambda: self.service
        self.client = TestClient(app)

    def tearDown(self) -> None:
        self.client.close()
        app.dependency_overrides.clear()

    def test_questions_list_and_details_keep_hidden_cases_private(self) -> None:
        questions_response = self.client.get("/coding/questions")
        self.assertEqual(questions_response.status_code, 200)
        questions = questions_response.json()
        self.assertEqual(len(questions), 10)
        self.assertEqual(questions[0]["id"], "two-sum")
        self.assertNotIn("starter_code", questions[0])

        detail_response = self.client.get("/coding/questions/two-sum")
        self.assertEqual(detail_response.status_code, 200)
        detail = detail_response.json()
        self.assertEqual(detail["hidden_test_case_count"], 2)
        self.assertEqual(len(detail["public_test_cases"]), 2)
        self.assertNotIn("hidden_test_cases", detail)
        self.assertNotIn("hidden-1", detail_response.text)

    def test_submission_uses_isolated_limits_and_hides_hidden_case_data(self) -> None:
        created = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "two-sum",
                "code": "public class Main {}",
                "mode": "submit",
            },
        )
        self.assertEqual(created.status_code, 202)
        self.assertNotIn("private-token", created.text)
        self.assertTrue(all(item["enable_network"] is False for item in self.provider.submissions))
        self.assertTrue(all(item["cpu_time_limit"] == 2 for item in self.provider.submissions))

        status_response = self.client.get(
            f"/coding/submissions/{created.json()['submission_id']}"
        )
        self.assertEqual(status_response.status_code, 200)
        status = status_response.json()
        self.assertEqual(status["status"], "completed")
        self.assertTrue(status["all_passed"])
        self.assertEqual(status["hidden_test_case_count"], 2)
        self.assertTrue(status["hidden_tests_passed"])
        self.assertEqual(len(status["test_results"]), 2)
        self.assertNotIn("private-token", status_response.text)
        self.assertNotIn("hidden-1", status_response.text)
        self.assertNotIn("hidden-2", status_response.text)
        self.assertTrue(all("hidden" not in result for result in status["test_results"]))
        self.assertEqual(status["test_results"][0]["memory_kb"], 1024)

    def test_wrong_answer_is_not_marked_as_success(self) -> None:
        self.provider.accepted = False
        created = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "binary-search",
                "code": "public class Main {}",
                "mode": "submit",
            },
        )
        status = self.client.get(
            f"/coding/submissions/{created.json()['submission_id']}"
        ).json()

        self.assertFalse(status["all_passed"])
        self.assertTrue(all(not result["passed"] for result in status["test_results"]))
        self.assertFalse(status["hidden_tests_passed"])

    def test_execution_failures_are_reported_without_hidden_case_details(self) -> None:
        cases = [
            (6, "Compilation Error", "Main.java:1: error"),
            (5, "Time Limit Exceeded", None),
            (10, "Memory Limit Exceeded", None),
        ]

        for status_id, description, compile_output in cases:
            with self.subTest(description=description):
                self.provider.status_id = status_id
                self.provider.status_description = description
                self.provider.compile_output = compile_output
                created = self.client.post(
                    "/coding/submissions",
                    json={
                        "question_id": "two-sum",
                        "code": "public class Main {}",
                        "mode": "submit",
                    },
                )
                status = self.client.get(
                    f"/coding/submissions/{created.json()['submission_id']}"
                ).json()

                self.assertFalse(status["all_passed"])
                self.assertFalse(status["hidden_tests_passed"])
                self.assertEqual(len(status["test_results"]), 2)
                self.assertTrue(
                    all(result["status"] == description for result in status["test_results"])
                )
                if compile_output:
                    self.assertIn(compile_output, status["test_results"][0]["error"])

    def test_custom_run_is_not_reported_as_a_passing_test(self) -> None:
        created = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "two-sum",
                "code": "public class Main {}",
                "mode": "run",
                "custom_input": "1\n1\n2\n",
            },
        )
        status = self.client.get(
            f"/coding/submissions/{created.json()['submission_id']}"
        ).json()

        self.assertTrue(status["completed"])
        self.assertNotIn("all_passed", status)
        self.assertNotIn("passed", status["test_results"][0])
        self.assertEqual(status["test_results"][0]["input"], "1\n1\n2\n")

    def test_pending_submission_is_polled_until_real_results_arrive(self) -> None:
        self.provider.status_id = 1
        self.provider.status_description = "In Queue"
        created = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "two-sum",
                "code": "public class Main {}",
                "mode": "submit",
            },
        )

        pending = self.client.get(
            f"/coding/submissions/{created.json()['submission_id']}"
        ).json()
        self.assertFalse(pending["completed"])
        self.assertNotIn("all_passed", pending)
        self.assertNotIn("hidden_tests_passed", pending)
        self.assertTrue(all("passed" not in result for result in pending["test_results"]))

        self.provider.status_id = None
        self.provider.status_description = None
        completed = self.client.get(
            f"/coding/submissions/{created.json()['submission_id']}"
        ).json()
        self.assertTrue(completed["completed"])
        self.assertTrue(completed["all_passed"])
        self.assertTrue(completed["hidden_tests_passed"])

    def test_unconfigured_execution_returns_an_explicit_error_without_results(self) -> None:
        unconfigured_service = CodingExecutionService(
            Settings(coding_execution_provider="disabled")
        )
        app.dependency_overrides[get_execution_service] = lambda: unconfigured_service

        execution_status = self.client.get("/coding/execution/status").json()
        response = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "two-sum",
                "code": "public class Main {}",
                "mode": "submit",
            },
        )

        self.assertFalse(execution_status["configured"])
        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json()["detail"]["code"], "execution_not_configured")
        self.assertNotIn("test_results", response.text)

    def test_unknown_questions_and_provider_errors_are_reported(self) -> None:
        unknown_question = self.client.get("/coding/questions/not-a-question")
        self.assertEqual(unknown_question.status_code, 404)

        missing_submission = self.client.get("/coding/submissions/not-a-submission")
        self.assertEqual(missing_submission.status_code, 404)

        self.provider.fail_status = True
        created = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "two-sum",
                "code": "public class Main {}",
                "mode": "run",
                "custom_input": "1\n1\n2\n",
            },
        )
        provider_error = self.client.get(
            f"/coding/submissions/{created.json()['submission_id']}"
        )
        self.assertEqual(provider_error.status_code, 502)
        self.assertEqual(
            provider_error.json()["detail"]["code"],
            "execution_provider_unavailable",
        )

    def test_request_validation_rejects_oversized_source(self) -> None:
        response = self.client.post(
            "/coding/submissions",
            json={
                "question_id": "two-sum",
                "code": "x" * 20_001,
                "mode": "submit",
            },
        )
        self.assertEqual(response.status_code, 422)


if __name__ == "__main__":
    unittest.main()
