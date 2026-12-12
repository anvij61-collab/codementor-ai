
import { Editor } from '@monaco-editor/react'
import { useCallback, useEffect, useState } from 'react'
import { Check, CircleAlert, Clock3, Play, RotateCcw, Send } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import {
  createCodingSubmission,
  fetchCodingExecutionStatus,
  fetchCodingQuestion,
  fetchCodingQuestions,
  fetchCodingSubmission,
} from '../lib/api'
import { queueProgressSave } from '../lib/progressSync'
import {
  readCodingProgress,
  recordCodingAttempt,
  recordSuccessfulSubmission,
  saveCodingDraft,
  writeCodingProgress,
} from '../data/coding/progress'

function getErrorMessage(error, t) {
  if (error?.code === 'backend_unreachable') return t.codingBackendError
  if (error?.code === 'execution_not_configured') return t.codingExecutionNotConfigured
  if (error?.code === 'execution_provider_unavailable') return t.codingProviderError
  return error?.message || t.codingSubmissionError
}

function DifficultyBadge({ difficulty, t }) {
  const labelKey = {
    easy: 'dsaEasy',
    medium: 'dsaMedium',
    hard: 'dsaHard',
  }[difficulty]
  const styles = {
    easy: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    medium: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
    hard: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  }

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[difficulty] || styles.easy}`}>
      {labelKey ? t[labelKey] : difficulty}
    </span>
  )
}

function OutputText({ value, fallback }) {
  const hasValue = value !== null && value !== undefined

  return (
    <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-slate-950 p-3 text-xs leading-5 text-slate-100">
      <code>{hasValue ? value : fallback}</code>
    </pre>
  )
}

function TestCaseResult({ result, completed, mode, t }) {
  const stateLabel = !completed
    ? result.status === 'In Queue'
      ? t.codingQueued
      : t.codingRunning
    : mode === 'run'
      ? t.codingRunComplete
    : result.passed
      ? t.codingTestPassed
      : t.codingTestFailed
  const stateStyle = !completed
    ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
    : result.passed !== false
      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
      : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'

  return (
    <article className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {result.hidden ? t.codingHiddenTest : result.label}
        </h4>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${stateStyle}`}>
          {stateLabel}
        </span>
      </div>
      {result.hidden ? (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{result.status}</p>
      ) : (
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          {result.input !== undefined ? (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.codingCustomInput}</p>
              <OutputText value={result.input} fallback={t.codingNoOutput} />
            </div>
          ) : null}
          {result.expected_output !== undefined ? (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.codingExpectedOutput}
              </p>
              <OutputText value={result.expected_output} fallback={t.codingNoOutput} />
            </div>
          ) : null}
          {result.actual_output !== null && result.actual_output !== undefined ? (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.codingActualOutput}
              </p>
              <OutputText value={result.actual_output} fallback={t.codingNoOutput} />
            </div>
          ) : null}
          {result.error ? (
            <div className="min-w-0 lg:col-span-2">
              <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                {t.codingCompileOrRuntimeError}
              </p>
              <OutputText value={result.error} fallback={t.codingNoOutput} />
            </div>
          ) : null}
        </div>
      )}
      {!result.hidden ? (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.codingExecutionStatus}: {result.status}
        </p>
      ) : null}
      {result.execution_time !== null && result.execution_time !== undefined ? (
        <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Clock3 className="h-3.5 w-3.5" />
          {t.codingExecutionTime}: {result.execution_time}s
        </p>
      ) : null}
      {result.memory_kb !== null && result.memory_kb !== undefined ? (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.codingMemoryUsage}: {result.memory_kb} KB
        </p>
      ) : null}
    </article>
  )
}

export default function CodingPracticePage() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const { questionId } = useParams()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [questionsLoaded, setQuestionsLoaded] = useState(false)
  const [questionsError, setQuestionsError] = useState(null)
  const [questionRetry, setQuestionRetry] = useState(0)
  const [executionConfiguration, setExecutionConfiguration] = useState(null)
  const [executionConfigurationError, setExecutionConfigurationError] = useState(null)
  const [question, setQuestion] = useState(null)
  const [questionError, setQuestionError] = useState(null)
  const [detailRetry, setDetailRetry] = useState(0)
  const [progress, setProgress] = useState(readCodingProgress)
  const [code, setCode] = useState('')
  const [customInput, setCustomInput] = useState('')
  const [draftStatus, setDraftStatus] = useState(null)
  const [progressError, setProgressError] = useState(false)
  const [activeSubmission, setActiveSubmission] = useState(null)
  const [submissionStatus, setSubmissionStatus] = useState(null)
  const [submissionError, setSubmissionError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    let active = true
    fetchCodingQuestions()
      .then((result) => {
        if (active) setQuestions(result)
      })
      .catch((error) => {
        if (active) setQuestionsError(error)
      })
      .finally(() => {
        if (active) setQuestionsLoaded(true)
      })

    fetchCodingExecutionStatus()
      .then((result) => {
        if (active) {
          setExecutionConfiguration(result)
          setExecutionConfigurationError(null)
        }
      })
      .catch((error) => {
        if (active) setExecutionConfigurationError(error)
      })

    return () => {
      active = false
    }
  }, [questionRetry])

  useEffect(() => {
    if (!questionId && questionsLoaded && questions.length) {
      navigate(`/coding-practice/${questions[0].id}`, { replace: true })
    }
  }, [navigate, questionId, questions, questionsLoaded])

  useEffect(() => {
    if (!questionId) return undefined

    let active = true
    fetchCodingQuestion(questionId)
      .then((result) => {
        if (!active) return
        setQuestionError(null)
        setQuestion(result)
        const savedProgress = readCodingProgress()
        setProgress(savedProgress)
        setCode(savedProgress.drafts[questionId] ?? result.starter_code)
        setCustomInput(result.public_test_cases[0]?.input || '')
        setDraftStatus(savedProgress.drafts[questionId] !== undefined ? 'saved' : null)
        setSubmissionStatus(null)
        setSubmissionError(null)
      })
      .catch((error) => {
        if (active) setQuestionError({ questionId, error })
      })

    return () => {
      active = false
    }
  }, [detailRetry, questionId])

  useEffect(() => {
    if (!activeSubmission?.submission_id) return undefined

    let active = true
    let requestPending = false
    const pollSubmission = async () => {
      if (requestPending) return
      requestPending = true
      try {
        const result = await fetchCodingSubmission(activeSubmission.submission_id)
        if (!active) return
        setSubmissionStatus(result)
        if (result.completed) {
          setIsSubmitting(false)
          if (activeSubmission.mode === 'submit' && result.all_passed === true) {
            try {
              const nextProgress = recordSuccessfulSubmission(
                readCodingProgress(),
                activeSubmission.question_id,
                result,
              )
              writeCodingProgress(nextProgress)
              queueProgressSave('coding', nextProgress)
              setProgress(nextProgress)
              setProgressError(false)
            } catch {
              setProgressError(true)
            }
          }
          setActiveSubmission(null)
        }
      } catch (error) {
        if (active) {
          setSubmissionError(error)
          setIsSubmitting(false)
          setActiveSubmission(null)
        }
      } finally {
        requestPending = false
      }
    }

    pollSubmission()
    const intervalId = window.setInterval(pollSubmission, 1200)
    return () => {
      active = false
      window.clearInterval(intervalId)
    }
  }, [activeSubmission])

  const activeQuestion = question?.id === questionId ? question : null
  const currentQuestionError =
    questionError?.questionId === questionId ? questionError?.error : null
  const isQuestionLoading = Boolean(questionId) && !activeQuestion && !currentQuestionError
  const visibleSubmissionStatus =
    submissionStatus?.question_id === questionId ? submissionStatus : null
  const visibleSubmissionError =
    submissionError?.questionId === questionId ? submissionError?.error : null

  const persistProgressUpdate = useCallback((updateProgress) => {
    try {
      const currentProgress = readCodingProgress()
      const nextProgress = updateProgress(currentProgress)
      writeCodingProgress(nextProgress)
      queueProgressSave('coding', nextProgress)
      setProgress(nextProgress)
      setProgressError(false)
      return true
    } catch {
      setProgressError(true)
      return false
    }
  }, [])

  const handleCodeChange = (nextCode) => {
    const value = nextCode ?? ''
    setCode(value)
    if (!activeQuestion) return

    const saved = persistProgressUpdate((current) =>
      saveCodingDraft(current, activeQuestion.id, value),
    )
    setDraftStatus(saved ? 'saved' : 'error')
  }

  const handleResetCode = () => {
    if (!activeQuestion) return
    handleCodeChange(activeQuestion.starter_code)
  }

  const handleExecution = async (mode) => {
    if (!activeQuestion || isSubmitting) return

    persistProgressUpdate((current) => recordCodingAttempt(current, activeQuestion.id))
    setActiveSubmission(null)
    setSubmissionStatus(null)
    setSubmissionError(null)
    setIsSubmitting(true)

    try {
      const result = await createCodingSubmission({
        question_id: activeQuestion.id,
        code,
        mode,
        custom_input: mode === 'run' ? customInput : '',
      })
      setActiveSubmission(result)
    } catch (error) {
      setSubmissionError({ questionId: activeQuestion.id, error })
      setIsSubmitting(false)
    }
  }

  const handleRetryQuestions = () => {
    setQuestionsError(null)
    setQuestionsLoaded(false)
    setQuestionRetry((current) => current + 1)
  }

  const handleRetryDetail = () => {
    setQuestionError(null)
    setDetailRetry((current) => current + 1)
  }

  const loadingMessage = !questionsLoaded
    ? t.codingLoadingQuestions
    : questionsError
      ? getErrorMessage(questionsError, t)
      : currentQuestionError
        ? getErrorMessage(currentQuestionError, t)
        : t.codingLoadingQuestion

  if (!questionsLoaded && !questionsError) {
    return (
      <Card>
        <p className="text-sm text-slate-600 dark:text-slate-300">{t.codingLoadingQuestions}</p>
      </Card>
    )
  }

  if (questionsError) {
    return (
      <Card role="alert">
        <p className="font-semibold text-slate-900 dark:text-white">{t.codingLoadError}</p>
        <p className="mt-2 text-sm text-rose-700 dark:text-rose-300" role="alert">
          {getErrorMessage(questionsError, t)}
        </p>
        <button
          type="button"
          onClick={handleRetryQuestions}
          className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          {t.codingRetry}
        </button>
      </Card>
    )
  }

  if (!questionId && !questions.length) {
    return <Card>{t.codingLoadError}</Card>
  }

  if (isQuestionLoading) {
    return <Card>{t.codingLoadingQuestion}</Card>
  }

  if (currentQuestionError || (questionId && !activeQuestion && questionsLoaded)) {
    return (
      <Card role="alert">
        <p className="font-semibold text-slate-900 dark:text-white">{t.codingNotFound}</p>
        {currentQuestionError ? (
          <p className="mt-2 text-sm text-rose-700 dark:text-rose-300" role="alert">
            {getErrorMessage(currentQuestionError, t)}
          </p>
        ) : null}
        {currentQuestionError ? (
          <button
            type="button"
            onClick={handleRetryDetail}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            {t.codingRetry}
          </button>
        ) : (
          <Link
            to="/coding-practice"
            className="mt-4 inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            {t.codingQuestions}
          </Link>
        )}
      </Card>
    )
  }

  if (!activeQuestion) return <Card>{loadingMessage}</Card>

  const visibleAttemptCount = progress.attemptedQuestionIds.length
  const visibleSolvedCount = progress.solvedQuestionIds.length
  const isExecutingThisQuestion = isSubmitting && activeSubmission?.question_id === questionId

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
          {t.codingPractice}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.codingPracticeTitle}
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          {t.codingPracticeSubtitle}
        </p>
        <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold">
          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200">
            {t.codingAttempted}: {visibleAttemptCount}
          </span>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
            {t.codingSolved}: {visibleSolvedCount}
          </span>
        </div>
      </header>

      <Card className="!p-3 sm:!p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {t.codingQuestionPicker}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {questions.length} {t.codingQuestions.toLocaleLowerCase()}
          </span>
        </div>
        <nav aria-label={t.codingQuestions} className="flex gap-2 overflow-x-auto pb-1">
          {questions.map((item) => {
            const isActive = item.id === activeQuestion.id
            const isSolved = progress.solvedQuestionIds.includes(item.id)
            return (
              <Link
                key={item.id}
                to={`/coding-practice/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-w-44 items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                  isActive
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-500/50 dark:bg-indigo-500/10 dark:text-indigo-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                <span className="truncate font-medium">{item.title}</span>
                {isSolved ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                ) : null}
              </Link>
            )
          })}
        </nav>
      </Card>

      {executionConfiguration?.configured === false ? (
        <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="text-sm font-semibold">{t.codingExecutionNotConfigured}</p>
            <p className="mt-1 text-xs leading-5">{t.codingExecutionNotConfiguredHint}</p>
          </div>
        </div>
      ) : executionConfigurationError ? (
        <div className="flex gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-950 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-sm" role="alert">
            {getErrorMessage(executionConfigurationError, t)}
          </p>
        </div>
      ) : executionConfiguration?.configured ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
          <Check className="h-4 w-4" />
          {t.codingExecutionConfigured}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {t.codingProviderChecking}
        </div>
      )}

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(18rem,0.82fr)_minmax(0,1.18fr)]">
        <Card className="min-w-0 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {activeQuestion.title}
              </h2>
              <DifficultyBadge difficulty={activeQuestion.difficulty} t={t} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeQuestion.topic_tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <section>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {t.codingProblemStatement}
            </h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600 dark:text-slate-300">
              {activeQuestion.statement}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {t.codingExamples}
            </h3>
            <div className="mt-2 space-y-3">
              {activeQuestion.examples.map((example, index) => (
                <article
                  key={`${activeQuestion.id}-example-${index}`}
                  className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {t.codingSample} {index + 1}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setCustomInput(example.input)}
                      className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
                    >
                      {t.codingUseInput}
                    </button>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {t.codingCustomInput}
                  </p>
                  <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-2.5 text-xs leading-5 text-slate-100">
                    <code>{example.input}</code>
                  </pre>
                  <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {t.codingExpectedOutput}
                  </p>
                  <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-2.5 text-xs leading-5 text-slate-100">
                    <code>{example.expected_output}</code>
                  </pre>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {t.codingConstraints}
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {activeQuestion.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {t.codingTests}
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t.codingPublicSamples}: {activeQuestion.public_test_cases.length}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.codingHiddenCases}: {activeQuestion.hidden_test_case_count}
            </p>
          </section>
        </Card>

        <div className="min-w-0 space-y-5">
          <Card className="!p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.codingWorkspace}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {draftStatus === 'saved' ? t.codingDraftSaved : t.codingResetHint}
                </p>
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                {t.codingLanguage}
                <select
                  value="java"
                  disabled
                  aria-label={t.codingLanguage}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="java">{t.codingJava}</option>
                </select>
              </label>
            </div>

            <div className="min-w-0 overflow-hidden rounded-b-2xl">
              <Editor
                height="440px"
                language="java"
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                value={code}
                onChange={handleCodeChange}
                loading={<div className="p-5 text-sm text-slate-500">{t.codingLoadingQuestion}</div>}
                options={{
                  automaticLayout: true,
                  fontSize: 13,
                  minimap: { enabled: false },
                  padding: { top: 14, bottom: 14 },
                  scrollBeyondLastLine: false,
                  tabSize: 4,
                  wordWrap: 'on',
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 p-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() => handleExecution('run')}
                disabled={isSubmitting || !code.trim()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Play className="h-4 w-4" />
                {t.codingRun}
              </button>
              <button
                type="button"
                onClick={() => handleExecution('submit')}
                disabled={isSubmitting || !code.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {t.codingSubmit}
              </button>
              <button
                type="button"
                onClick={handleResetCode}
                className="ml-auto inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-4 w-4" />
                {t.codingResetCode}
              </button>
            </div>
            {draftStatus === 'error' || progressError ? (
              <p className="px-4 pb-3 text-xs font-medium text-rose-700 dark:text-rose-300" role="alert">
                {t.codingDraftError}
              </p>
            ) : null}
          </Card>

          <Card>
            <label
              htmlFor="coding-custom-input"
              className="text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              {t.codingCustomInput}
            </label>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.codingCustomInputHint}
            </p>
            <textarea
              id="coding-custom-input"
              value={customInput}
              onChange={(event) => setCustomInput(event.target.value)}
              rows={5}
              maxLength={10_000}
              className="mt-3 w-full resize-y rounded-xl border border-slate-300 bg-slate-950 p-3 font-mono text-xs leading-5 text-slate-100 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700"
            />
          </Card>

          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {visibleSubmissionStatus?.mode === 'run' ? t.codingOutput : t.codingTestResults}
              </h2>
              {visibleSubmissionStatus?.completed && visibleSubmissionStatus.mode === 'submit' ? (
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    visibleSubmissionStatus.all_passed
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'
                  }`}
                >
                  {visibleSubmissionStatus.all_passed ? t.codingAllPassed : t.codingNotAllPassed}
                </span>
              ) : null}
            </div>

            {isExecutingThisQuestion ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400" role="status">
                {visibleSubmissionStatus?.status === 'running' ? t.codingRunning : t.codingQueued}
              </p>
            ) : null}
            {visibleSubmissionError ? (
              <p className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-800 dark:bg-rose-500/10 dark:text-rose-200" role="alert">
                {getErrorMessage(visibleSubmissionError, t)}
              </p>
            ) : null}
            {visibleSubmissionStatus?.test_results?.length ? (
              <div className="mt-4 space-y-3">
                {visibleSubmissionStatus.test_results.map((result) => (
                  <TestCaseResult
                    key={result.id}
                    result={result}
                    completed={visibleSubmissionStatus.completed}
                    mode={visibleSubmissionStatus.mode}
                    t={t}
                  />
                ))}
              </div>
            ) : !isExecutingThisQuestion && !visibleSubmissionError ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                {t.codingNoTestResults}
              </p>
            ) : null}
            {visibleSubmissionStatus?.hidden_test_case_count > 0 ? (
              <div className="mt-4 rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {t.codingHiddenCases} ({visibleSubmissionStatus.hidden_test_case_count})
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400" role="status">
                  {!visibleSubmissionStatus.completed
                    ? t.codingHiddenPending
                    : visibleSubmissionStatus.hidden_tests_passed
                      ? t.codingHiddenPassed
                      : t.codingHiddenFailed}
                </p>
              </div>
            ) : null}
            {visibleSubmissionStatus?.mode === 'run' && visibleSubmissionStatus.completed ? (
              <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.codingRunComplete}
              </p>
            ) : null}
          </Card>
        </div>
      </div>
    </div>
  )
}
