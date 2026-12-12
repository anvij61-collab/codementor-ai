import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  StepBack,
  StepForward,
} from 'lucide-react'
import Card from '../components/ui/Card'
import { useLanguage } from '../context/LanguageContext'
import { loc } from '../data/dsa/text'
import {
  VISUALIZER_ALGORITHMS,
  VISUALIZER_ALGORITHM_MAP,
} from '../data/visualizer/traceDefinitions'
import {
  createAlgorithmTrace,
  parseVisualizerInput,
} from '../data/visualizer/traceEngine'

const initialAlgorithm = VISUALIZER_ALGORITHMS[0]

function createDraft(input) {
  return {
    values: input.values.join(', '),
    target: input.target == null ? '' : String(input.target),
    k: input.k == null ? '' : String(input.k),
  }
}

function formatValue(value) {
  if (Array.isArray(value)) return `[${value.join(', ')}]`
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .map(([key, item]) => `${key}: ${formatValue(item)}`)
      .join(', ')
  }
  return String(value)
}

function ArrayRow({ row, step, t }) {
  const rowPointers = step.pointers.filter((pointer) => pointer.row === row.id)

  return (
    <div className="mt-4">
      <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {row.label}
      </p>
      {row.values.length ? (
        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-max gap-2">
            {row.values.map((value, index) => {
              const isInput = row.id === 'values'
              const isActive = isInput && step.activeIndices.includes(index)
              const isSwapped = isInput && step.swappedIndices.includes(index)
              const isCompared = isInput && step.comparison?.indices.includes(index)
              const pointerLabels = rowPointers.filter((pointer) => pointer.index === index)

              return (
                <div
                  key={`${row.id}-${index}`}
                  className="flex w-14 flex-col items-center gap-1"
                  aria-label={`${row.label}, index ${index}, value ${value}`}
                >
                  <div className="flex min-h-5 flex-wrap justify-center gap-1">
                    {pointerLabels.map((pointer) => (
                      <span
                        key={pointer.name}
                        className="rounded bg-indigo-100 px-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                      >
                        {pointer.name}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border text-sm font-bold transition-colors ${
                      isSwapped
                        ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-100'
                        : isCompared
                          ? 'border-violet-400 bg-violet-100 text-violet-900 dark:border-violet-400 dark:bg-violet-500/20 dark:text-violet-100'
                          : isActive
                            ? 'border-indigo-500 bg-indigo-100 text-indigo-900 dark:border-indigo-400 dark:bg-indigo-500/25 dark:text-indigo-100'
                            : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {value}
                  </div>
                  <span className="text-[10px] text-slate-400">{index}</span>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">
          {t.visualizerEmptyArray}
        </p>
      )}
    </div>
  )
}

function CodePanel({ title, children, className = '' }) {
  return (
    <section className={`min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${className}`}>
      <h2 className="border-b border-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 dark:border-slate-800 dark:text-slate-100">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function AlgorithmVisualizerPage() {
  const { t, language } = useLanguage()
  const [algorithmId, setAlgorithmId] = useState(initialAlgorithm.id)
  const [inputDraft, setInputDraft] = useState(() => createDraft(initialAlgorithm.defaultInput))
  const [trace, setTrace] = useState(() =>
    createAlgorithmTrace(initialAlgorithm.id, initialAlgorithm.defaultInput),
  )
  const [playback, setPlayback] = useState({ stepIndex: 0, isPlaying: false })
  const [speed, setSpeed] = useState(1)
  const [errorKey, setErrorKey] = useState(null)

  const definition = VISUALIZER_ALGORITHM_MAP[algorithmId]
  const { stepIndex, isPlaying } = playback
  const step = trace.steps[stepIndex]
  const lastStepIndex = trace.steps.length - 1

  useEffect(() => {
    if (!isPlaying) return undefined

    const intervalId = window.setInterval(() => {
      setPlayback((current) => {
        if (!current.isPlaying) return current

        const nextStepIndex = Math.min(current.stepIndex + 1, lastStepIndex)
        return {
          stepIndex: nextStepIndex,
          isPlaying: nextStepIndex < lastStepIndex,
        }
      })
    }, 1000 / speed)

    return () => window.clearInterval(intervalId)
  }, [isPlaying, lastStepIndex, speed])

  const handleAlgorithmChange = (nextAlgorithmId) => {
    const nextDefinition = VISUALIZER_ALGORITHM_MAP[nextAlgorithmId]
    setAlgorithmId(nextAlgorithmId)
    setInputDraft(createDraft(nextDefinition.defaultInput))
    setTrace(createAlgorithmTrace(nextAlgorithmId, nextDefinition.defaultInput))
    setPlayback({ stepIndex: 0, isPlaying: false })
    setErrorKey(null)
  }

  const handleApplyInput = (event) => {
    event.preventDefault()
    const parsed = parseVisualizerInput(algorithmId, inputDraft)
    if (parsed.errorKey) {
      setErrorKey(parsed.errorKey)
      setPlayback((current) => ({ ...current, isPlaying: false }))
      return
    }

    setTrace(createAlgorithmTrace(algorithmId, parsed.input))
    setPlayback({ stepIndex: 0, isPlaying: false })
    setErrorKey(null)
  }

  const handleReset = () => {
    setPlayback({ stepIndex: 0, isPlaying: false })
    setErrorKey(null)
  }

  const handlePrevious = () => {
    setPlayback((current) => ({
      stepIndex: Math.max(0, current.stepIndex - 1),
      isPlaying: false,
    }))
  }

  const handleNext = () => {
    setPlayback((current) => ({
      stepIndex: Math.min(lastStepIndex, current.stepIndex + 1),
      isPlaying: false,
    }))
  }

  const updateInputDraft = (field) => (event) => {
    setInputDraft((current) => ({ ...current, [field]: event.target.value }))
    setErrorKey(null)
  }

  const rows = [
    { id: 'values', label: t.visualizerInputArray, values: step.array },
    ...(step.auxiliaryArray
      ? [{ id: 'prefix', label: t.visualizerPrefixArray, values: step.auxiliaryArray }]
      : []),
  ]

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">
          {t.algorithmVisualizer}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.visualizerTitle}
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          {t.visualizerSubtitle}
        </p>
      </header>

      <Card>
        <form className="space-y-4" onSubmit={handleApplyInput}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1.5 sm:col-span-2 lg:col-span-1">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t.visualizerAlgorithm}
              </span>
              <select
                value={algorithmId}
                onChange={(event) => handleAlgorithmChange(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {VISUALIZER_ALGORITHMS.map((algorithm) => (
                  <option key={algorithm.id} value={algorithm.id}>
                    {loc(algorithm.name, language)}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 sm:col-span-2 lg:col-span-2">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t.visualizerArrayLabel}
              </span>
              <input
                value={inputDraft.values}
                onChange={updateInputDraft('values')}
                inputMode="text"
                autoComplete="off"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>

            {definition.inputKind === 'target' ? (
              <label className="space-y-1.5">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t.visualizerTargetLabel}
                </span>
                <input
                  value={inputDraft.target}
                  onChange={updateInputDraft('target')}
                  inputMode="numeric"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </label>
            ) : null}

            {definition.inputKind === 'window' ? (
              <label className="space-y-1.5">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t.visualizerWindowSizeLabel}
                </span>
                <input
                  value={inputDraft.k}
                  onChange={updateInputDraft('k')}
                  inputMode="numeric"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </label>
            ) : null}
          </div>

          {errorKey ? (
            <p className="text-sm font-medium text-rose-700 dark:text-rose-300" role="alert">
              {t[errorKey]}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
              {loc(definition.description, language)}
            </p>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              {t.visualizerApplyInput}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </Card>

      <Card className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {t.visualizerVisualization}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t.visualizerStep} {stepIndex + 1} / {trace.steps.length}
              <span className="mx-2 text-slate-300 dark:text-slate-600">|</span>
              {t.visualizerLine}: {step.lineNumber || '-'}
            </p>
          </div>
          {step.completed ? (
            <span className="inline-flex w-fit items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              {t.visualizerCompleted}
            </span>
          ) : null}
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)]">
          <section className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 sm:p-5">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {loc(definition.name, language)}
              </h3>
              {step.result !== null ? (
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  {t.visualizerResult}: {formatValue(step.result)}
                </p>
              ) : null}
            </div>

            {rows.map((row) => (
              <ArrayRow key={row.id} row={row} step={step} t={t} />
            ))}

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t.visualizerPointers}
                </h3>
                {step.pointers.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {step.pointers.map((pointer) => (
                      <span
                        key={`${pointer.name}-${pointer.row}`}
                        className="rounded-lg bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200"
                      >
                        {pointer.name}: {pointer.index}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {t.visualizerNoPointers}
                  </p>
                )}
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t.visualizerVariables}
                </h3>
                {Object.keys(step.variables).length ? (
                  <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                    {Object.entries(step.variables).map(([name, value]) => (
                      <div key={name} className="contents">
                        <dt className="truncate text-slate-500 dark:text-slate-400">{name}</dt>
                        <dd className="truncate text-right font-semibold text-slate-800 dark:text-slate-100">
                          {formatValue(value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {t.visualizerNoVariables}
                  </p>
                )}
              </div>
            </div>

            <div
              className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/80 p-3 text-sm leading-6 text-indigo-950 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-100"
              aria-live="polite"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                {t.visualizerExplanation}
              </p>
              <p className="mt-1">{loc(step.explanation, language)}</p>
            </div>

            {step.comparison || step.swappedIndices.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {step.comparison ? (
                  <span className="rounded-lg bg-violet-100 px-2.5 py-1.5 text-xs font-semibold text-violet-800 dark:bg-violet-500/15 dark:text-violet-200">
                    {t.visualizerComparison}: {step.comparison.expression} = {String(step.comparison.result)}
                  </span>
                ) : null}
                {step.swappedIndices.length ? (
                  <span className="rounded-lg bg-amber-100 px-2.5 py-1.5 text-xs font-semibold text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
                    {t.visualizerSwaps}: {step.swappedIndices.join(' <-> ')}
                  </span>
                ) : null}
              </div>
            ) : null}
          </section>

          <div className="grid min-w-0 gap-4">
            <CodePanel title={t.dsaPseudocode}>
              <ol className="max-h-72 overflow-auto bg-slate-950 p-3 font-mono text-xs leading-6 text-slate-300">
                {trace.pseudocodeLines.map((line, index) => {
                  const lineNumber = index + 1
                  const isCurrentLine = lineNumber === step.lineNumber
                  return (
                    <li
                      key={`${lineNumber}-${line}`}
                      className={`grid grid-cols-[2rem_minmax(0,1fr)] gap-2 rounded px-2 ${
                        isCurrentLine ? 'bg-indigo-500/25 text-white' : ''
                      }`}
                    >
                      <span className="select-none text-right text-slate-500">{lineNumber}</span>
                      <code className="whitespace-pre">{line || ' '}</code>
                    </li>
                  )
                })}
              </ol>
            </CodePanel>
            <CodePanel title={t.dsaJavaImplementation}>
              <pre className="max-h-72 overflow-auto bg-slate-950 p-4 text-xs leading-6 text-slate-300">
                <code>{trace.javaImplementation}</code>
              </pre>
            </CodePanel>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setPlayback((current) => ({ ...current, isPlaying: !current.isPlaying }))
              }
              disabled={!isPlaying && stepIndex >= lastStepIndex}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? t.visualizerPause : t.visualizerPlay}
            </button>
            <button
              type="button"
              onClick={handlePrevious}
              disabled={stepIndex === 0}
              aria-label={t.visualizerPrevious}
              className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <StepBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={stepIndex >= lastStepIndex}
              aria-label={t.visualizerNext}
              className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <StepForward className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label={t.visualizerReset}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">{t.visualizerReset}</span>
            </button>
            <div className="ml-auto flex min-w-44 flex-1 items-center gap-3 sm:flex-none">
              <label
                htmlFor="visualizer-speed"
                className="shrink-0 text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t.visualizerSpeed}
              </label>
              <input
                id="visualizer-speed"
                type="range"
                min="0.5"
                max="4"
                step="0.5"
                value={speed}
                onChange={(event) => setSpeed(Number(event.target.value))}
                className="min-w-0 flex-1 accent-indigo-600"
              />
              <span className="w-8 text-right text-xs font-semibold text-slate-700 dark:text-slate-200">
                {speed}x
              </span>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {step.completed
                ? t.visualizerCompleted
                : stepIndex === 0
                  ? t.visualizerReady
                  : t.visualizerInProgress}
            </span>
            <span>{stepIndex + 1} / {trace.steps.length}</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
