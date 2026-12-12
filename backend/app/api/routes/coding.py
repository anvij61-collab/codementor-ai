from typing import Any, Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, ConfigDict, Field

from app.coding.execution import (
    CodingExecutionService,
    ExecutionNotConfiguredError,
    ExecutionProviderError,
    get_execution_service,
)
from app.coding.questions import QUESTIONS, get_question_detail, list_question_summaries

router = APIRouter(prefix="/coding", tags=["coding practice"])


class QuestionSummary(BaseModel):
    id: str
    title: str
    difficulty: Literal["easy", "medium", "hard"]
    topic_tags: list[str]


class PublicTestCase(BaseModel):
    id: str
    label: str
    input: str
    expected_output: str


class QuestionDetail(QuestionSummary):
    statement: str
    constraints: list[str]
    examples: list[dict[str, str]]
    starter_code: str
    public_test_cases: list[PublicTestCase]
    hidden_test_case_count: int


class ExecutionStatus(BaseModel):
    configured: bool
    provider: str | None
    message: str | None


class SubmissionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    question_id: str = Field(min_length=1, max_length=100)
    code: str = Field(min_length=1, max_length=20_000)
    mode: Literal["run", "submit"]
    custom_input: str = Field(default="", max_length=10_000)


class SubmissionCreated(BaseModel):
    submission_id: str
    question_id: str
    mode: Literal["run", "submit"]
    status: Literal["queued"]


class TestResult(BaseModel):
    id: str
    label: str
    status: str
    passed: bool | None
    execution_time: float | None
    memory_kb: int | None
    actual_output: str | None = None
    error: str | None = None
    input: str | None = None
    expected_output: str | None = None


class SubmissionStatus(BaseModel):
    submission_id: str
    question_id: str
    mode: Literal["run", "submit"]
    status: Literal["queued", "running", "completed"]
    completed: bool
    all_passed: bool | None
    hidden_test_case_count: int
    hidden_tests_passed: bool | None
    test_results: list[TestResult]


@router.get("/questions", response_model=list[QuestionSummary])
def get_questions() -> list[dict[str, Any]]:
    return list_question_summaries()


@router.get("/questions/{question_id}", response_model=QuestionDetail)
def get_question(question_id: str) -> dict[str, Any]:
    question = get_question_detail(question_id)
    if question is None:
        raise HTTPException(status_code=404, detail="Question not found.")
    return question


@router.get("/execution/status", response_model=ExecutionStatus)
def get_execution_status(
    service: CodingExecutionService = Depends(get_execution_service),
) -> dict[str, Any]:
    return service.execution_status()


@router.post("/submissions", response_model=SubmissionCreated, status_code=202)
def create_submission(
    request: SubmissionRequest,
    service: CodingExecutionService = Depends(get_execution_service),
) -> dict[str, Any]:
    question = QUESTIONS.get(request.question_id)
    if question is None:
        raise HTTPException(status_code=404, detail="Question not found.")

    try:
        return service.create_submission(
            question,
            request.code,
            request.mode,
            request.custom_input,
        )
    except ExecutionNotConfiguredError as error:
        raise HTTPException(
            status_code=503,
            detail={
                "code": "execution_not_configured",
                "message": "Code execution is not configured. Configure an isolated Judge0 CE instance to run code.",
            },
        ) from error
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error
    except ExecutionProviderError as error:
        raise HTTPException(
            status_code=502,
            detail={
                "code": "execution_provider_unavailable",
                "message": str(error),
            },
        ) from error


@router.get(
    "/submissions/{submission_id}",
    response_model=SubmissionStatus,
    response_model_exclude_none=True,
)
def get_submission_status(
    submission_id: str,
    service: CodingExecutionService = Depends(get_execution_service),
) -> dict[str, Any]:
    try:
        submission = service.get_submission(submission_id)
    except ExecutionProviderError as error:
        raise HTTPException(
            status_code=502,
            detail={
                "code": "execution_provider_unavailable",
                "message": str(error),
            },
        ) from error

    if submission is None:
        raise HTTPException(status_code=404, detail="Submission not found or expired.")
    return submission
