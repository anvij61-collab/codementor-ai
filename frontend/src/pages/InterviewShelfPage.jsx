
import { queueProgressSave } from '../lib/progressSync'
import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Boxes,
  Braces,
  Check,
  Code2,
  Coffee,
  Cpu,
  Database,
  Search,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Network,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import PageHeader from '../components/ui/PageHeader'
import {
  getInterviewText,
  INTERVIEW_CATEGORIES,
  INTERVIEW_CATEGORY_MAP,
  INTERVIEW_QUESTIONS,
  INTERVIEW_QUESTION_MAP,
} from '../data/interviews/questions'
import {
  getInterviewProgressSummary,
  readInterviewProgress,
  setInterviewQuestionStatus,
  writeInterviewProgress,
} from '../data/interviews/progress'
import { useLanguage } from '../context/LanguageContext'

const CATEGORY_ICONS = {
  coffee: Coffee,
  braces: Braces,
  terminal: Terminal,
  code: Code2,
  database: Database,
  server: Server,
  cpu: Cpu,
  network: Network,
  boxes: Boxes,
  workflow: Workflow,
  chart: Database,
  brain: Brain,
  sparkles: Sparkles,
}

function DifficultyBadge({ difficulty, t }) {
  const styles = {
    easy: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    medium: 'bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300',
    hard: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  }
  const labels = {
    easy: t.interviewEasy,
    medium: t.interviewMedium,
    hard: t.interviewHard,
  }

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[difficulty]}`}>
      {labels[difficulty]}
    </span>
  )
}

function ProgressBadge({ status, t }) {
  const labels = {
    attempted: t.interviewAttempted,
    completed: t.interviewCompleted,
  }

  if (!status) {
    return (
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {t.interviewNotAttempted}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
        status === 'completed'
          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
          : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'
      }`}
    >
      {status === 'completed' ? <Check className="h-3.5 w-3.5" /> : null}
      {labels[status]}
    </span>
  )
}

function InterviewQuestionCard({ item, progress, language, t }) {
  const category = INTERVIEW_CATEGORY_MAP[item.categoryId]

  return (
    <Card className="flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-500/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
          {getInterviewText(category.name, language)} · {getInterviewText(item.topic, language)}
        </span>
        <DifficultyBadge difficulty={item.difficulty} t={t} />
      </div>
      <Link
        to={`/interview-shelf/${item.id}`}
        className="mt-3 text-base font-semibold leading-6 text-slate-900 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-white dark:hover:text-indigo-300"
      >
        {getInterviewText(item.title, language)}
      </Link>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {getInterviewText(item.statement, language)}
      </p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        <ProgressBadge status={progress.statuses[item.id]} t={t} />
        <Link
          to={`/interview-shelf/${item.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
        >
          {t.interviewOpenQuestion}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  )
}

function InterviewQuestionDetail({ item, language, t, progress, onSetStatus }) {
  const category = INTERVIEW_CATEGORY_MAP[item.categoryId]
  const status = progress.statuses[item.id] || null
  const followUps = item.followUps.map((followUp) => getInterviewText(followUp, language))

  return (
    <div>
      <Link
        to="/interview-shelf"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.interviewBack}
      </Link>
      <PageHeader
        title={getInterviewText(item.title, language)}
        subtitle={`${getInterviewText(category.name, language)} · ${getInterviewText(item.topic, language)}`}
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.interviewQuestion}
              </h2>
              <DifficultyBadge difficulty={item.difficulty} t={t} />
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
              {getInterviewText(item.statement, language)}
            </p>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.interviewDetailedAnswer}
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">
              {getInterviewText(item.answer, language)}
            </p>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.interviewSimpleExplanation}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {getInterviewText(item.simple, language)}
            </p>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.interviewPracticalExample}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {getInterviewText(item.example, language)}
            </p>
          </Card>

          {followUps.length ? (
            <Card>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.interviewFollowUps}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {followUps.map((followUp) => <li key={followUp}>{followUp}</li>)}
              </ul>
            </Card>
          ) : null}
        </div>

        <aside className="space-y-5">
          <Card>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.interviewLearningProgress}
            </h2>
            <div className="mt-3">
              <ProgressBadge status={status} t={t} />
            </div>
            <div className="mt-4 grid gap-2">
              <button
                type="button"
                aria-pressed={status === 'attempted'}
                onClick={() => onSetStatus(item.id, 'attempted')}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                  status === 'attempted'
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/50 dark:bg-indigo-500/10 dark:text-indigo-200'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {t.interviewMarkAttempted}
              </button>
              <button
                type="button"
                aria-pressed={status === 'completed'}
                onClick={() => onSetStatus(item.id, 'completed')}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                  status === 'completed'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-500/10 dark:text-emerald-200'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {t.interviewMarkCompleted}
              </button>
              {status ? (
                <button
                  type="button"
                  onClick={() => onSetStatus(item.id, null)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  {t.interviewClearProgress}
                </button>
              ) : null}
            </div>
          </Card>
          <Card>
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              {t.interviewProgressHint}
            </p>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default function InterviewShelfPage() {
  const { t, language } = useLanguage()
  const { questionId } = useParams()
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState('all')
  const [categoryId, setCategoryId] = useState('all')
  const [progress, setProgress] = useState(readInterviewProgress)
  const question = questionId ? INTERVIEW_QUESTION_MAP[questionId] : null

  const updateQuestionStatus = (id, status) => {
    const nextProgress = setInterviewQuestionStatus(progress, id, status)
    writeInterviewProgress(nextProgress)
    queueProgressSave('interviews', nextProgress)
    setProgress(nextProgress)
  }

  const summary = getInterviewProgressSummary(progress, INTERVIEW_QUESTIONS)
  const filteredQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    return INTERVIEW_QUESTIONS.filter((item) => {
      if (categoryId !== 'all' && item.categoryId !== categoryId) return false
      if (difficulty !== 'all' && item.difficulty !== difficulty) return false
      if (!normalizedQuery) return true

      const searchableText = [
        ...Object.values(item.title),
        ...Object.values(item.topic),
        ...Object.values(item.statement),
        ...Object.values(item.answer),
        ...Object.values(INTERVIEW_CATEGORY_MAP[item.categoryId].name),
      ]
        .join(' ')
        .toLocaleLowerCase()

      return searchableText.includes(normalizedQuery)
    })
  }, [categoryId, difficulty, query])

  if (questionId) {
    if (!question) {
      return (
        <Card>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.interviewNotFound}</p>
          <Link
            to="/interview-shelf"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-300"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.interviewBack}
          </Link>
        </Card>
      )
    }

    return (
      <InterviewQuestionDetail
        item={question}
        language={language}
        t={t}
        progress={progress}
        onSetStatus={updateQuestionStatus}
      />
    )
  }

  const normalizedQuery = query.trim().toLocaleLowerCase()

  return (
    <div>
      <PageHeader title={t.interviewShelf} subtitle={t.interviewShelfSubtitle} />

      <Card className="mb-6 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/15">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-100">{t.interviewLearningProgress}</p>
            <p className="mt-1 text-2xl font-semibold">
              {summary.completed} / {summary.total} {t.interviewQuestionsCompleted}
            </p>
            <p className="mt-1 text-sm text-indigo-100">
              {summary.attempted} {t.interviewQuestionsAttempted}
            </p>
          </div>
          <div className="w-full sm:max-w-xs">
            <div className="mb-2 flex justify-between text-xs font-medium text-indigo-100">
              <span>{t.interviewCompletion}</span>
              <span>{summary.percentage}%</span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full bg-white/20"
              role="progressbar"
              aria-label={t.interviewCompletion}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={summary.percentage}
            >
              <div
                className="h-full rounded-full bg-white transition-[width]"
                style={{ width: `${summary.percentage}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      <section aria-labelledby="interview-categories-heading">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="interview-categories-heading" className="text-base font-semibold text-slate-900 dark:text-white">
              {t.interviewCategories}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.interviewCategoriesHint}</p>
          </div>
          <button
            type="button"
            onClick={() => setCategoryId('all')}
            aria-pressed={categoryId === 'all'}
            className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
              categoryId === 'all'
                ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/50 dark:bg-indigo-500/10 dark:text-indigo-200'
                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {t.interviewAllCategories} ({INTERVIEW_QUESTIONS.length})
          </button>
        </div>
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {INTERVIEW_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon]
            const count = INTERVIEW_QUESTIONS.filter((item) => item.categoryId === category.id).length
            return (
              <button
                type="button"
                key={category.id}
                onClick={() => setCategoryId(category.id)}
                aria-pressed={categoryId === category.id}
                className={`rounded-2xl border p-3 text-left transition sm:p-4 ${
                  categoryId === category.id
                    ? 'border-indigo-300 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/10'
                    : 'border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/40'
                }`}
              >
                <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-300" />
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  {getInterviewText(category.name, language)}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {count} {t.interviewQuestions}
                </p>
              </button>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="interview-question-list-heading">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="interview-question-list-heading" className="text-base font-semibold text-slate-900 dark:text-white">
              {t.interviewQuestions}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {filteredQuestions.length} {t.interviewQuestionsShown}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_180px]">
            <label className="relative block">
              <span className="sr-only">{t.interviewSearchLabel}</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.interviewSearchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </label>
            <label className="block">
              <span className="sr-only">{t.interviewDifficultyFilter}</span>
              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="all">{t.interviewAllDifficulties}</option>
                <option value="easy">{t.interviewEasy}</option>
                <option value="medium">{t.interviewMedium}</option>
                <option value="hard">{t.interviewHard}</option>
              </select>
            </label>
          </div>
        </div>

        {filteredQuestions.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredQuestions.map((item) => (
              <InterviewQuestionCard
                key={item.id}
                item={item}
                progress={progress}
                language={language}
                t={t}
              />
            ))}
          </div>
        ) : (
          <Card>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {normalizedQuery || difficulty !== 'all' || categoryId !== 'all'
                ? t.interviewNoResults
                : t.interviewNoQuestions}
            </p>
          </Card>
        )}
      </section>

      <p className="mt-6 text-xs leading-5 text-slate-500 dark:text-slate-400">
        {t.interviewCuratedNotice}
      </p>
    </div>
  )
}
