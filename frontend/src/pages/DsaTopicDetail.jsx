import { ArrowLeft, Check, Clock3, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import PageHeader from '../components/ui/PageHeader'
import { DSA_CATEGORIES } from '../data/dsa/categories'
import { DSA_TOPIC_MAP } from '../data/dsa'
import { loc } from '../data/dsa/text'

function UnitToggle({ completed, label, onToggle, t }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
        completed
          ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20'
          : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-200 dark:hover:bg-indigo-500/20'
      }`}
      aria-pressed={completed}
    >
      {completed ? <Check className="h-4 w-4" /> : null}
      {completed ? t.dsaMarkIncomplete : label}
    </button>
  )
}

function SectionNavigation({ t }) {
  const sections = [
    ['introduction', t.dsaIntroduction],
    ['concepts', t.dsaConcepts],
    ['algorithms', t.dsaAlgorithms],
    ['practice', t.dsaPracticeQuestions],
  ]

  return (
    <nav
      aria-label={t.dsaSectionNavigation}
      className="mb-5 flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
    >
      {sections.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-200"
        >
          {label}
        </a>
      ))}
    </nav>
  )
}

function ProgressSummary({ progress, topic, language, t }) {
  return (
    <Card className="mb-5 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/15">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-100">{t.dsaTopicProgress}</p>
          <p className="mt-1 text-lg font-semibold">
            {progress.completedUnits} / {progress.totalUnits} {t.dsaLearningUnits}
          </p>
          <p className="mt-1 text-xs text-indigo-100">
            {progress.isComplete ? t.dsaTopicComplete : t.dsaCompleteUnitsToFinish}
          </p>
        </div>
        <div className="w-full sm:max-w-xs">
          <div className="mb-2 flex justify-between text-xs font-medium text-indigo-100">
            <span>{loc(topic.name, language)}</span>
            <span>{progress.percentage}%</span>
          </div>
          <div
            className="h-2.5 overflow-hidden rounded-full bg-white/20"
            role="progressbar"
            aria-label={t.dsaTopicProgress}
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

function Complexity({ label, value }) {
  return (
    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
      {label}: {value}
    </span>
  )
}

function CodeBlock({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-100">
        <code>{value}</code>
      </pre>
    </div>
  )
}

export default function DsaTopicDetail({ topic, language, progress, onToggleUnit, t }) {
  const category = DSA_CATEGORIES.find((item) => item.id === topic.categoryId)
  const prerequisites = (topic.prerequisites || []).map((id) => DSA_TOPIC_MAP[id]).filter(Boolean)

  return (
    <div>
      <Link
        to="/dsa-shelf"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.dsaBack}
      </Link>
      <PageHeader title={loc(topic.name, language)} subtitle={loc(topic.description, language)} />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {category ? (
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200">
            {loc(category.name, language)}
          </span>
        ) : null}
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {t[`dsa${topic.difficulty[0].toUpperCase()}${topic.difficulty.slice(1)}`] || topic.difficulty}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <Clock3 className="h-4 w-4" />
          {topic.estimatedMinutes} {t.dsaMinutes}
        </span>
      </div>

      <ProgressSummary progress={progress} topic={topic} language={language} t={t} />
      <SectionNavigation t={t} />

      <div className="space-y-5">
        <section id="introduction" className="scroll-mt-24">
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.dsaIntroduction}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.dsaDefinition}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {loc(topic.introduction.definition, language)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.dsaWhyUse}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {loc(topic.introduction.whyUse, language)}
                </p>
              </div>
            </div>
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.dsaApplications}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {topic.introduction.applications.map((application, index) => (
                  <li key={`${topic.id}-application-${index}`}>{loc(application, language)}</li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.dsaPrerequisites}</h3>
              {prerequisites.length ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {prerequisites.map((prerequisite) => (
                    <Link
                      key={prerequisite.id}
                      to={`/dsa-shelf/${prerequisite.id}`}
                      className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-indigo-600 hover:border-indigo-300 dark:border-slate-700 dark:text-indigo-300"
                    >
                      {loc(prerequisite.name, language)}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t.dsaNoPrerequisites}</p>
              )}
            </div>
          </Card>
        </section>

        <section id="concepts" className="scroll-mt-24">
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.dsaConcepts}</h2>
            <div className="mt-4 space-y-4">
              {topic.concepts.map((concept) => {
                const isCompleted = progress.completedConceptIds.includes(concept.id)
                return (
                  <article
                    key={concept.id}
                    className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {loc(concept.title, language)}
                      </h3>
                      <UnitToggle
                        completed={isCompleted}
                        label={t.dsaMarkConceptComplete}
                        onToggle={() => onToggleUnit('concepts', concept.id)}
                        t={t}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {loc(concept.explanation, language)}
                    </p>
                    <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {t.dsaExamples}
                      </p>
                      <p className="mt-1 whitespace-pre-line text-sm leading-6 text-slate-700 dark:text-slate-200">
                        {loc(concept.example, language)}
                      </p>
                    </div>
                    {concept.visual ? (
                      <div className="mt-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {t.dsaIllustration}
                        </p>
                        <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs leading-6 text-slate-100">
                          <code>{loc(concept.visual, language)}</code>
                        </pre>
                      </div>
                    ) : null}
                    {concept.commonMistakes?.length ? (
                      <div className="mt-4">
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {t.dsaCommonMistakes}
                        </h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                          {concept.commonMistakes.map((mistake, index) => (
                            <li key={`${concept.id}-mistake-${index}`}>{loc(mistake, language)}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>
          </Card>
        </section>

        <section id="algorithms" className="scroll-mt-24">
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.dsaAlgorithms}</h2>
            <div className="mt-4 space-y-5">
              {topic.algorithms.map((algorithm, index) => {
                const isLearned = progress.learnedAlgorithmIds.includes(algorithm.id)
                return (
                  <article
                    id={`algorithm-${algorithm.id}`}
                    key={algorithm.id}
                    className="scroll-mt-24 rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
                          {t.dsaAlgorithm} {index + 1}
                        </p>
                        <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                          {loc(algorithm.name, language)}
                        </h3>
                      </div>
                      <UnitToggle
                        completed={isLearned}
                        label={t.dsaMarkAlgorithmLearned}
                        onToggle={() => onToggleUnit('algorithms', algorithm.id)}
                        t={t}
                      />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Complexity label={t.dsaTimeComplexity} value={algorithm.timeComplexity} />
                      <Complexity label={t.dsaSpaceComplexity} value={algorithm.spaceComplexity} />
                    </div>
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.dsaIntuition}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {loc(algorithm.intuition, language)}
                      </p>
                    </div>
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.dsaStepByStep}</h4>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {algorithm.steps.map((step, stepIndex) => (
                          <li key={`${algorithm.id}-step-${stepIndex}`}>{loc(step, language)}</li>
                        ))}
                      </ol>
                    </div>
                    <div className="mt-4 grid gap-4 xl:grid-cols-2">
                      <CodeBlock label={t.dsaPseudocode} value={algorithm.pseudocode} />
                      <CodeBlock label={t.dsaJavaImplementation} value={algorithm.javaImplementation} />
                    </div>
                    <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {t.dsaWalkthrough}
                      </h4>
                      <p className="mt-1 whitespace-pre-line text-sm leading-6 text-slate-700 dark:text-slate-200">
                        {loc(algorithm.walkthrough, language)}
                      </p>
                    </div>
                  </article>
                )
              })}
            </div>
          </Card>
        </section>

        <section id="practice" className="scroll-mt-24">
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t.dsaPracticeQuestions}</h2>
            <div className="mt-4 space-y-4">
              {topic.questions.map((question) => {
                const isAttempted = progress.attemptedQuestionIds.includes(question.id)
                const relatedAlgorithm = topic.algorithms.find(
                  (algorithm) => algorithm.id === question.relatedAlgorithmId,
                )
                return (
                  <article
                    key={question.id}
                    className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-slate-900 dark:text-white">
                            {loc(question.title, language)}
                          </h3>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {t[`dsa${question.difficulty[0].toUpperCase()}${question.difficulty.slice(1)}`] || question.difficulty}
                          </span>
                        </div>
                      </div>
                      <UnitToggle
                        completed={isAttempted}
                        label={t.dsaMarkQuestionAttempted}
                        onToggle={() => onToggleUnit('questions', question.id)}
                        t={t}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {loc(question.statement, language)}
                    </p>
                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                      {question.examples.map((example, index) => (
                        <div
                          key={`${question.id}-example-${index}`}
                          className="min-w-0 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            {t.dsaExample} {index + 1}
                          </p>
                          <pre className="mt-2 overflow-x-auto text-xs leading-5 text-slate-700 dark:text-slate-200">
                            <code>{`${t.dsaInput}: ${example.input}\n${t.dsaOutput}: ${example.output}`}</code>
                          </pre>
                          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            {loc(example.explanation, language)}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {t.dsaConstraints}
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {question.constraints.map((constraint, index) => (
                          <li key={`${question.id}-constraint-${index}`}>{loc(constraint, language)}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-sm dark:border-slate-800">
                      {relatedAlgorithm ? (
                        <a
                          href={`#algorithm-${relatedAlgorithm.id}`}
                          className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
                        >
                          {t.dsaRelatedAlgorithm}: {loc(relatedAlgorithm.name, language)}
                        </a>
                      ) : null}
                      {question.externalUrl ? (
                        <a
                          href={question.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
                        >
                          {t.dsaOpenReference}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                )
              })}
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
