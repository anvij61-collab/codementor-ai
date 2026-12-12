
import { queueProgressSave } from '../lib/progressSync'
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock3, ExternalLink, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import PageHeader from '../components/ui/PageHeader'
import { useLanguage } from '../context/LanguageContext'
import { getLearningText, LEARNING_PATHS, LEARNING_PATHS_BY_ID } from '../data/learning/paths'
import {
  getLearningDeskProgressSummary,
  getLearningProgressSummary,
  readLearningProgress,
  setLearningStepCompleted,
  writeLearningProgress,
} from '../data/learning/progress'

const EMPTY_PROGRESS = { version: 1, completedStepIds: [] }

function readInitialProgressState() {
  try {
    return { progress: readLearningProgress(), storageError: false }
  } catch (error) {
    console.error('Unable to read Learning Desk progress.', error)
    return { progress: EMPTY_PROGRESS, storageError: true }
  }
}

function ProgressBar({ label, percentage, className = '', inverse = false }) {
  return (
    <div className={className}>
      <div className={`mb-2 flex items-center justify-between gap-3 text-xs font-medium ${inverse ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div
        className={`h-2 overflow-hidden rounded-full ${inverse ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800'}`}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >
        <div
          className={`h-full rounded-full transition-[width] ${inverse ? 'bg-white' : 'bg-indigo-600 dark:bg-indigo-400'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function LearningPathCard({ path, language, progress, t }) {
  const summary = getLearningProgressSummary(progress, path)
  const steps = path.levels.flatMap((level) => level.steps)

  return (
    <Card className="flex h-full flex-col transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-500/40">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
        <BookOpen className="h-5 w-5" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
        {getLearningText(path.name, language)}
      </h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {getLearningText(path.intro, language)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5" />
          {path.estimatedHours} {t.learningHours}
        </span>
        <span>{summary.completed}/{steps.length} {t.learningStepsCompleted}</span>
      </div>
      <ProgressBar label={t.learningProgress} percentage={summary.percentage} className="mt-4" />
      <Link
        to={`/learning-desk/${path.id}`}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
      >
        {t.learningOpenPath}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </Card>
  )
}

function LearningStep({ step, language, completed, onToggle, t }) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h4 className="font-semibold text-slate-900 dark:text-white">
            {getLearningText(step.title, language)}
          </h4>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {getLearningText(step.description, language)}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={completed}
          aria-label={completed ? t.learningMarkIncomplete : t.learningMarkComplete}
          onClick={() => onToggle(step.id, !completed)}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition ${
            completed
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200'
              : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {completed ? <Check className="h-4 w-4" /> : null}
          {completed ? t.learningMarkIncomplete : t.learningMarkComplete}
        </button>
      </div>
      <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 dark:border-slate-800 md:grid-cols-2">
        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t.learningConcepts}
          </h5>
          <ul className="mt-2 flex flex-wrap gap-2">
            {step.concepts.map((concept, index) => (
              <li
                key={`${step.id}-concept-${index}`}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {getLearningText(concept, language)}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t.learningExercise}
          </h5>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {getLearningText(step.exercise, language)}
          </p>
          <p className="mt-2 text-sm font-medium text-indigo-700 dark:text-indigo-300">
            {t.learningMilestone}: {getLearningText(step.milestone, language)}
          </p>
        </div>
      </div>
    </Card>
  )
}

function LearningPathDetail({ path, language, progress, onToggleStep, t }) {
  const summary = getLearningProgressSummary(progress, path)
  const levelLabels = {
    beginner: t.learningBeginner,
    intermediate: t.learningIntermediate,
    advanced: t.learningAdvanced,
  }

  return (
    <div>
      <Link
        to="/learning-desk"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.learningBack}
      </Link>
      <PageHeader
        title={getLearningText(path.name, language)}
        subtitle={getLearningText(path.intro, language)}
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section aria-labelledby="learning-roadmap-heading">
            <h2 id="learning-roadmap-heading" className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
              {t.learningLevels}
            </h2>
            <div className="space-y-6">
              {path.levels.map((level) => (
                <section key={level.id} aria-labelledby={`learning-level-${level.id}`}>
                  <h3 id={`learning-level-${level.id}`} className="mb-3 text-base font-semibold text-indigo-700 dark:text-indigo-300">
                    {levelLabels[level.id]}
                  </h3>
                  <div className="space-y-3">
                    {level.steps.map((step) => (
                      <LearningStep
                        key={step.id}
                        step={step}
                        language={language}
                        completed={progress.completedStepIds.includes(step.id)}
                        onToggle={onToggleStep}
                        t={t}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>

          <section aria-labelledby="learning-projects-heading">
            <h2 id="learning-projects-heading" className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
              {t.learningProjects}
            </h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {path.projects.map((project) => (
                <Card key={project.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {getLearningText(project.title, language)}
                    </h3>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                      {levelLabels[project.levelId]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {getLearningText(project.description, language)}
                  </p>
                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <InfoBlock label={t.learningProjectSkills} value={project.skills} language={language} />
                    <InfoBlock label={t.learningProjectStack} value={project.stack} language={language} />
                    <InfoBlock label={t.learningProjectOutcome} value={project.outcome} language={language} />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {t.learningProjectMilestones}
                      </h4>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                        {project.milestones.map((milestone, index) => (
                          <li key={`${project.id}-milestone-${index}`}>{getLearningText(milestone, language)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <Card>
            <h2 className="font-semibold text-slate-900 dark:text-white">{t.learningProgress}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {summary.completed} / {summary.total} {t.learningStepsCompleted}
            </p>
            <ProgressBar label={t.learningProgress} percentage={summary.percentage} className="mt-4" />
          </Card>
          <Card>
            <h2 className="font-semibold text-slate-900 dark:text-white">{t.learningEstimatedTime}</h2>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <Clock3 className="h-4 w-4" />
              {path.estimatedHours} {t.learningHours}
            </p>
            <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">{t.learningPrerequisites}</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {path.prerequisites.map((prerequisite, index) => (
                <li key={`${path.id}-prerequisite-${index}`}>{getLearningText(prerequisite, language)}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="font-semibold text-slate-900 dark:text-white">{t.learningResources}</h2>
            <ul className="mt-3 space-y-3">
              {path.resources.map((resource) => (
                <li key={resource.id}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
                  >
                    <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {getLearningText(resource.title, language)}
                      <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">
                        {t.learningExternalResource} · {resource.kind}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  )
}

function InfoBlock({ label, value, language }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</h4>
      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{getLearningText(value, language)}</p>
    </div>
  )
}

export default function LearningDeskPage() {
  const { t, language } = useLanguage()
  const { pathId } = useParams()
  const [query, setQuery] = useState('')
  const [initialState] = useState(readInitialProgressState)
  const [progress, setProgress] = useState(initialState.progress)
  const [storageError, setStorageError] = useState(initialState.storageError)
  const path = pathId ? LEARNING_PATHS_BY_ID[pathId] : null

  const summary = getLearningDeskProgressSummary(progress)
  const filteredPaths = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    if (!normalizedQuery) return LEARNING_PATHS

    return LEARNING_PATHS.filter((item) => {
      const values = [
        ...Object.values(item.name),
        ...Object.values(item.intro),
        ...item.prerequisites.flatMap((value) => Object.values(value)),
        ...item.levels.flatMap((level) => level.steps.flatMap((step) => Object.values(step.title))),
      ]
      return values.join(' ').toLocaleLowerCase().includes(normalizedQuery)
    })
  }, [query])

  const toggleStep = (stepId, completed) => {
    try {
      const nextProgress = setLearningStepCompleted(progress, stepId, completed)
      writeLearningProgress(nextProgress)
      queueProgressSave('learning', nextProgress)
      setProgress(nextProgress)
      setStorageError(false)
    } catch (error) {
      console.error('Unable to save Learning Desk progress.', error)
      setStorageError(true)
    }
  }

  if (pathId) {
    if (!path) {
      return (
        <Card>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.learningPathNotFound}</p>
          <Link to="/learning-desk" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-300">
            <ArrowLeft className="h-4 w-4" />
            {t.learningBack}
          </Link>
        </Card>
      )
    }

    return (
      <div>
        {storageError ? <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">{t.learningSaveError}</p> : null}
        <LearningPathDetail
          path={path}
          language={language}
          progress={progress}
          onToggleStep={toggleStep}
          t={t}
        />
      </div>
    )
  }

  return (
    <div>
      <PageHeader title={t.learningDesk} subtitle={t.learningDeskSubtitle} />
      {storageError ? <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">{t.learningSaveError}</p> : null}

      <Card className="mb-6 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/15">
        <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
          <div>
            <p className="text-sm font-medium text-indigo-100">{t.learningProgress}</p>
            <p className="mt-1 text-2xl font-semibold">
              {summary.completed} / {summary.total} {t.learningStepsCompleted}
            </p>
            <p className="mt-1 text-sm text-indigo-100">
              {summary.completedPaths} {t.learningCompletedPaths}
            </p>
          </div>
          <ProgressBar label={t.learningProgress} percentage={summary.percentage} inverse />
        </div>
      </Card>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.learningPaths}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {LEARNING_PATHS.length} {t.learningPaths.toLocaleLowerCase()}
          </p>
        </div>
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">{t.learningSearchLabel}</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.learningSearchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </label>
      </div>
      {filteredPaths.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredPaths.map((item) => (
            <LearningPathCard key={item.id} path={item} language={language} progress={progress} t={t} />
          ))}
        </div>
      ) : (
        <Card>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.learningNoResults}</p>
        </Card>
      )}
    </div>
  )
}
