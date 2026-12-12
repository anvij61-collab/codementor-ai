
import { queueProgressSave } from '../lib/progressSync'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Clock3, Search } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import PageHeader from '../components/ui/PageHeader'
import { DSA_CATEGORIES } from '../data/dsa/categories'
import { DSA_TOPICS, DSA_TOPIC_MAP } from '../data/dsa'
import { loc } from '../data/dsa/text'
import { useLanguage } from '../context/LanguageContext'
import DsaTopicDetail from './DsaTopicDetail'
import {
  getOverallDsaProgress,
  getTopicProgress,
  readDsaProgress,
  toggleDsaProgressUnit,
  writeDsaProgress,
} from '../data/dsa/progress'

function DifficultyLabel({ difficulty, t }) {
  const labels = {
    beginner: t.dsaBeginner,
    intermediate: t.dsaIntermediate,
    advanced: t.dsaAdvanced,
  }

  const colors = {
    beginner: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    intermediate: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
    advanced: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  }

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        colors[difficulty] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
      }`}
    >
      {labels[difficulty] || difficulty}
    </span>
  )
}

function ProgressOverview({ progress, topicCount, t }) {
  return (
    <Card className="mb-6 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/15">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-100">{t.dsaProgress}</p>
          <p className="mt-1 text-2xl font-semibold">
            {progress.completedTopics} / {topicCount} {t.dsaTopicsComplete}
          </p>
          <p className="mt-1 text-sm text-indigo-100">
            {progress.completedUnits} / {progress.totalUnits} {t.dsaLearningUnits}
          </p>
        </div>
        <div className="w-full sm:max-w-xs">
          <div className="mb-2 flex justify-between text-xs font-medium text-indigo-100">
            <span>{t.dsaUnitsComplete}</span>
            <span>{progress.percentage}%</span>
          </div>
          <div
            className="h-2.5 overflow-hidden rounded-full bg-white/20"
            role="progressbar"
            aria-label={t.dsaProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percentage}
          >
            <div
              className="h-full rounded-full bg-white transition-[width]"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  )
}

function TopicCard({ topic, category, progress, t, language }) {
  const topicName = loc(topic.name, language)
  const conceptCount = topic.concepts?.length || 0

  return (
    <Card className="flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-500/40">
      <div className="flex items-start justify-between gap-3">
        <DifficultyLabel difficulty={topic.difficulty} t={t} />
        {progress.isComplete ? (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <Check className="h-4 w-4" />
            {t.dsaCompleted}
          </span>
        ) : null}
      </div>
      <Link
        to={`/dsa-shelf/${topic.id}`}
        className="mt-4 rounded-sm text-lg font-semibold text-slate-900 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-white dark:hover:text-indigo-300"
      >
        {topicName}
      </Link>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {loc(topic.description, language)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-4 w-4" />
          {topic.estimatedMinutes} {t.dsaMinutes}
        </span>
        {conceptCount ? <span>{conceptCount} {t.dsaConcepts}</span> : null}
        {category ? <span>{loc(category.name, language)}</span> : null}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        <Link
          to={`/dsa-shelf/${topic.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
        >
          {progress.completedUnits ? t.dsaContinueLearning : t.dsaStartLearning}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {progress.completedUnits}/{progress.totalUnits} · {progress.percentage}%
        </span>
      </div>
    </Card>
  )
}

export default function DsaShelfPage() {
  const { t, language } = useLanguage()
  const { topicId } = useParams()
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState('all')
  const [categoryId, setCategoryId] = useState('all')
  const [savedProgress, setSavedProgress] = useState(readDsaProgress)

  const toggleUnit = (topic, section, unitId) => {
    const nextProgress = toggleDsaProgressUnit(savedProgress, topic, section, unitId)
    writeDsaProgress(nextProgress)
    queueProgressSave('dsa', nextProgress)
    setSavedProgress(nextProgress)
  }

  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredTopics = DSA_TOPICS.filter((topic) => {
    if (categoryId !== 'all' && topic.categoryId !== categoryId) return false
    if (difficulty !== 'all' && topic.difficulty !== difficulty) return false
    if (!normalizedQuery) return true

    const searchableText = [
      loc(topic.name, language),
      loc(topic.description, language),
      ...(topic.concepts || []).map((concept) => loc(concept.title, language)),
    ]
      .join(' ')
      .toLocaleLowerCase()

    return searchableText.includes(normalizedQuery)
  })

  const topic = topicId ? DSA_TOPIC_MAP[topicId] : null
  if (topicId) {
    if (!topic) {
      return (
        <Card>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.dsaNotFound}</p>
          <Link
            to="/dsa-shelf"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-300"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.dsaBack}
          </Link>
        </Card>
      )
    }

    return (
      <DsaTopicDetail
        topic={topic}
        progress={getTopicProgress(topic, savedProgress.topics[topic.id])}
        onToggleUnit={(section, unitId) => toggleUnit(topic, section, unitId)}
        t={t}
        language={language}
      />
    )
  }

  const overallProgress = getOverallDsaProgress(DSA_TOPICS, savedProgress)

  return (
    <div>
      <PageHeader title={t.dsaShelf} subtitle={t.dsaSubtitle} />
      <ProgressOverview progress={overallProgress} topicCount={DSA_TOPICS.length} t={t} />

      <section aria-labelledby="dsa-categories-heading">
        <h2 id="dsa-categories-heading" className="mb-3 text-base font-semibold text-slate-900 dark:text-white">
          {t.dsaCategories}
        </h2>
        <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <button
            type="button"
            onClick={() => setCategoryId('all')}
            aria-pressed={categoryId === 'all'}
            className={`rounded-2xl border p-4 text-left transition ${
              categoryId === 'all'
                ? 'border-indigo-300 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/10'
                : 'border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/40'
            }`}
          >
            <p className="font-semibold text-slate-900 dark:text-white">{t.dsaAllTopics}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{DSA_TOPICS.length} {t.dsaTopics}</p>
          </button>
          {DSA_CATEGORIES.map((category) => {
            const count = DSA_TOPICS.filter((item) => item.categoryId === category.id).length
            return (
              <button
                type="button"
                key={category.id}
                onClick={() => setCategoryId(category.id)}
                aria-pressed={categoryId === category.id}
                className={`rounded-2xl border p-4 text-left transition ${
                  categoryId === category.id
                    ? 'border-indigo-300 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/10'
                    : 'border-slate-200 bg-white hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-900/70 dark:bg-slate-900/70 dark:hover:border-indigo-500/40'
                }`}
              >
                <p className="font-semibold text-slate-900 dark:text-white">{loc(category.name, language)}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{count} {t.dsaTopics}</p>
              </button>
            )
          })}
        </div>
      </section>

      <section aria-label={t.dsaSearchAndFilters}>
        <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <span className="sr-only">{t.dsaSearchTopics}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.dsaSearchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-indigo-500 dark:focus:ring-indigo-500/20"
            />
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-800 dark:bg-slate-900">
            <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">{t.dsaLevel}</span>
            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              className="min-w-32 bg-transparent py-3 text-sm text-slate-900 outline-none dark:text-white"
            >
              <option value="all">{t.dsaAllLevels}</option>
              <option value="beginner">{t.dsaBeginner}</option>
              <option value="intermediate">{t.dsaIntermediate}</option>
              <option value="advanced">{t.dsaAdvanced}</option>
            </select>
          </label>
        </div>
      </section>

      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          {filteredTopics.length} {t.dsaTopics}
        </h2>
        {categoryId !== 'all' || difficulty !== 'all' || query ? (
          <button
            type="button"
            onClick={() => {
              setCategoryId('all')
              setDifficulty('all')
              setQuery('')
            }}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
          >
            {t.dsaClearFilters}
          </button>
        ) : null}
      </div>

      {filteredTopics.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTopics.map((item) => (
            <TopicCard
              key={item.id}
              topic={item}
              category={DSA_CATEGORIES.find((itemCategory) => itemCategory.id === item.categoryId)}
              progress={getTopicProgress(item, savedProgress.topics[item.id])}
              t={t}
              language={language}
            />
          ))}
        </div>
      ) : (
        <Card className="py-10 text-center">
          <p className="font-semibold text-slate-900 dark:text-white">
            {normalizedQuery || difficulty !== 'all' ? t.dsaNoTopicsFound : t.dsaCategoryComingSoon}
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {normalizedQuery || difficulty !== 'all' ? t.dsaNoTopicsBody : t.dsaCategoryComingSoonBody}
          </p>
        </Card>
      )}
    </div>
  )
}
