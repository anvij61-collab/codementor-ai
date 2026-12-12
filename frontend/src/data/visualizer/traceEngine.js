import { VISUALIZER_ALGORITHM_MAP } from './traceDefinitions.js'

const INTEGER_PATTERN = /^[+-]?\d+$/
const MIN_INTEGER = -2147483648
const MAX_INTEGER = 2147483647
const MAX_VISUALIZER_VALUES = 50

function parseInteger(value) {
  const text = String(value).trim()
  if (!INTEGER_PATTERN.test(text)) return null

  const number = Number(text)
  return Number.isSafeInteger(number) && number >= MIN_INTEGER && number <= MAX_INTEGER ? number : null
}

function parseIntegerArray(value) {
  const text = String(value).trim()
  if (!text) return []

  const parts = text.split(',')
  if (parts.some((part) => !part.trim())) return null

  const values = parts.map(parseInteger)
  return values.some((number) => number === null) ? null : values
}

function validateInput(definition, input) {
  if (!input || !Array.isArray(input.values)) return 'visualizerInvalidArray'
  if (input.values.length > MAX_VISUALIZER_VALUES) return 'visualizerArrayLimit'
  if (
    input.values.some(
      (value) =>
        !Number.isSafeInteger(value) ||
        value < MIN_INTEGER ||
        value > MAX_INTEGER,
    )
  ) {
    return 'visualizerInvalidInteger'
  }
  if (
    definition.requiresSorted &&
    input.values.some((value, index) => index > 0 && value < input.values[index - 1])
  ) {
    return 'visualizerRequiresSorted'
  }

  if (definition.inputKind === 'target') {
    if (
      !Number.isSafeInteger(input.target) ||
      input.target < MIN_INTEGER ||
      input.target > MAX_INTEGER
    ) {
      return 'visualizerTargetRequired'
    }
  }

  if (definition.inputKind === 'window') {
    if (!Number.isSafeInteger(input.k) || input.k < 1) return 'visualizerWindowSizeInvalid'
    if (input.values.length && input.k > input.values.length) return 'visualizerWindowSizeInvalid'
  }

  return null
}

export function parseVisualizerInput(algorithmId, formValues) {
  const definition = VISUALIZER_ALGORITHM_MAP[algorithmId]
  if (!definition) throw new Error(`Unknown visualizer algorithm: ${algorithmId}`)

  const rawValues = String(formValues.values).trim()
  if (rawValues && rawValues.split(',').length > MAX_VISUALIZER_VALUES) {
    return { input: null, errorKey: 'visualizerArrayLimit' }
  }

  const values = parseIntegerArray(formValues.values)
  if (!values) return { input: null, errorKey: 'visualizerInvalidArray' }
  if (values.length > MAX_VISUALIZER_VALUES) {
    return { input: null, errorKey: 'visualizerArrayLimit' }
  }

  const input = { values }
  if (definition.inputKind === 'target') {
    const target = parseInteger(formValues.target)
    if (target === null) return { input: null, errorKey: 'visualizerTargetRequired' }
    input.target = target
  }
  if (definition.inputKind === 'window') {
    const k = parseInteger(formValues.k)
    if (k === null || k < 1 || (values.length > 0 && k > values.length)) {
      return { input: null, errorKey: 'visualizerWindowSizeInvalid' }
    }
    input.k = k
  }

  const errorKey = validateInput(definition, input)
  return errorKey ? { input: null, errorKey } : { input, errorKey: null }
}

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value

  Object.values(value).forEach(deepFreeze)
  return Object.freeze(value)
}

export function createAlgorithmTrace(algorithmId, input) {
  const definition = VISUALIZER_ALGORITHM_MAP[algorithmId]
  if (!definition) throw new Error(`Unknown visualizer algorithm: ${algorithmId}`)

  const errorKey = validateInput(definition, input)
  if (errorKey) throw new RangeError(`Invalid input for ${algorithmId}: ${errorKey}`)

  const steps = definition.createSteps(input).map((step, stepNumber) => ({
    ...step,
    stepNumber,
  }))
  if (!steps.length || !steps[steps.length - 1].completed) {
    throw new Error(`Trace for ${algorithmId} did not finish`)
  }

  return deepFreeze({
    id: definition.id,
    topicId: definition.topicId,
    inputKind: definition.inputKind,
    name: definition.name,
    description: definition.description,
    initialInput: { ...input, values: [...input.values] },
    pseudocodeLines: definition.pseudocode.trimEnd().split('\n'),
    javaImplementation: definition.javaImplementation,
    steps,
  })
}
