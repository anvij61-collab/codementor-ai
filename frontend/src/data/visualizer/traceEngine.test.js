import assert from 'node:assert/strict'
import test from 'node:test'
import { VISUALIZER_ALGORITHMS } from './traceDefinitions.js'
import { createAlgorithmTrace, parseVisualizerInput } from './traceEngine.js'

const finalStep = (algorithmId, input) => {
  const trace = createAlgorithmTrace(algorithmId, input)
  assert.equal(trace.steps.at(-1).completed, true)
  return trace.steps.at(-1)
}

test('linear search records comparisons, returns the first matching index, and handles misses', () => {
  const trace = createAlgorithmTrace('linear-search', { values: [4, 7, 7], target: 7 })
  assert.equal(trace.steps.find((step) => step.comparison?.result === true).lineNumber, 2)
  assert.equal(trace.steps.at(-1).result, 1)
  assert.equal(finalStep('linear-search', { values: [4, 7], target: 9 }).result, -1)
})

test('binary search narrows a sorted range and returns -1 for an empty or absent target', () => {
  const trace = createAlgorithmTrace('binary-search', { values: [1, 4, 7, 9], target: 7 })
  assert.equal(trace.steps.at(-1).result, 2)
  assert.ok(trace.steps.some((step) => step.lineNumber === 8 && step.variables.low === 2))
  assert.equal(finalStep('binary-search', { values: [], target: 5 }).result, -1)
  assert.equal(finalStep('binary-search', { values: [1, 3, 5], target: 4 }).result, -1)
})

test('two-pointer two-sum updates both pointers and returns matching indices', () => {
  const trace = createAlgorithmTrace('two-pointer-two-sum', { values: [1, 2, 4, 6], target: 8 })
  assert.deepEqual(trace.steps.at(-1).result, [1, 3])
  assert.ok(trace.steps.some((step) => step.pointers.some((pointer) => pointer.name === 'left')))
  assert.deepEqual(finalStep('two-pointer-two-sum', { values: [1, 2, 4], target: 20 }).result, [])
  assert.deepEqual(finalStep('two-pointer-two-sum', { values: [], target: 20 }).result, [])
})

test('sliding window computes a maximum sum and handles empty arrays', () => {
  const trace = createAlgorithmTrace('sliding-window-max-sum', {
    values: [2, 1, 5, 1, 3, 2],
    k: 3,
  })
  assert.deepEqual(trace.steps.at(-1).result, { sum: 9, start: 2, end: 4 })
  assert.ok(trace.steps.some((step) => step.lineNumber === 8 && step.comparison))
  assert.equal(
    finalStep('sliding-window-max-sum', { values: [], k: 3 }).result,
    null,
  )
})

test('prefix sum emits an auxiliary array and handles empty input', () => {
  const trace = createAlgorithmTrace('prefix-sum', { values: [3, 1, 4, 2] })
  assert.deepEqual(trace.steps.at(-1).result, [0, 3, 4, 8, 10])
  assert.ok(trace.steps.some((step) => step.lineNumber === 5 && step.pointers.some((pointer) => pointer.row === 'prefix')))
  assert.deepEqual(finalStep('prefix-sum', { values: [] }).result, [0])
})

test('reverse array captures swaps in immutable snapshots and handles short arrays', () => {
  const trace = createAlgorithmTrace('reverse-array', { values: [1, 2, 3, 4, 5] })
  const swapStep = trace.steps.find((step) => step.swappedIndices.length)
  assert.equal(swapStep.lineNumber, 4)
  assert.deepEqual(swapStep.array, [5, 2, 3, 4, 1])
  assert.deepEqual(trace.steps[0].array, [1, 2, 3, 4, 5])
  assert.ok(Object.isFrozen(trace.steps[0].array))
  assert.ok(Object.isFrozen(trace.steps[0].variables))
  assert.throws(() => trace.steps[0].array.push(99), TypeError)
  assert.deepEqual(finalStep('reverse-array', { values: [6] }).result, [6])
  assert.deepEqual(finalStep('reverse-array', { values: [] }).result, [])
})

test('input validation rejects malformed values, unsorted inputs, and invalid window sizes', () => {
  assert.equal(parseVisualizerInput('linear-search', { values: '1, nope', target: '1' }).errorKey, 'visualizerInvalidArray')
  assert.equal(parseVisualizerInput('linear-search', { values: '1.5', target: '1' }).errorKey, 'visualizerInvalidArray')
  assert.equal(parseVisualizerInput('linear-search', { values: '1', target: '' }).errorKey, 'visualizerTargetRequired')
  assert.equal(parseVisualizerInput('binary-search', { values: '2, 1', target: '1' }).errorKey, 'visualizerRequiresSorted')
  assert.equal(parseVisualizerInput('two-pointer-two-sum', { values: '4, 1', target: '5' }).errorKey, 'visualizerRequiresSorted')
  assert.equal(parseVisualizerInput('sliding-window-max-sum', { values: '1, 2', k: '3' }).errorKey, 'visualizerWindowSizeInvalid')
  assert.equal(parseVisualizerInput('reverse-array', { values: Array(51).fill('1').join(',') }).errorKey, 'visualizerArrayLimit')
  assert.throws(() => createAlgorithmTrace('not-an-algorithm', { values: [] }), /Unknown visualizer algorithm/)
})

test('all six definitions expose localized labels, pseudocode, Java code, and default input', () => {
  assert.equal(VISUALIZER_ALGORITHMS.length, 6)
  for (const definition of VISUALIZER_ALGORITHMS) {
    assert.ok(definition.name.en && definition.name.hi && definition.name.hinglish)
    assert.ok(definition.pseudocode.trim())
    assert.ok(definition.javaImplementation.includes('static '))
    assert.ok(definition.defaultInput.values)
    const trace = createAlgorithmTrace(definition.id, definition.defaultInput)
    assert.ok(trace.pseudocodeLines.length > 1)
    assert.ok(trace.steps.every((step, index) => step.stepNumber === index))
    assert.ok(trace.steps.every((step) => Number.isInteger(step.lineNumber)))
  }
})
