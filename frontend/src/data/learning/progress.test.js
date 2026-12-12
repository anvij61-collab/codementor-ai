import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getLearningDeskProgressSummary,
  getLearningProgressSummary,
  readLearningProgress,
  setLearningStepCompleted,
  writeLearningProgress,
} from './progress.js'
import { LEARNING_PATHS } from './paths.js'
import { LEARNING_DESK_PROGRESS_STORAGE_KEY } from '../../lib/constants.js'

class MemoryStorage {
  values = new Map()

  getItem(key) {
    return this.values.get(key) ?? null
  }

  setItem(key, value) {
    this.values.set(key, value)
  }
}

test('step completion persists under its own storage key and opening a path does not complete it', () => {
  const storage = new MemoryStorage()
  const initial = readLearningProgress(storage)
  assert.deepEqual(initial.completedStepIds, [])

  const path = LEARNING_PATHS[0]
  const step = path.levels[0].steps[0]
  const completed = setLearningStepCompleted(initial, step.id, true)
  writeLearningProgress(completed, storage)

  assert.deepEqual(readLearningProgress(storage).completedStepIds, [step.id])
  assert.equal(storage.values.has(LEARNING_DESK_PROGRESS_STORAGE_KEY), true)
  assert.equal(storage.values.has('codementor-dsa-progress'), false)
  assert.equal(storage.values.has('codementor-interview-progress'), false)
})

test('only known step IDs restore and progress can be cleared', () => {
  const storage = new MemoryStorage()
  storage.setItem(LEARNING_DESK_PROGRESS_STORAGE_KEY, JSON.stringify({
    completedStepIds: ['artificial-intelligence-1', 'unknown-step', 'artificial-intelligence-1'],
  }))
  const loaded = readLearningProgress(storage)
  assert.deepEqual(loaded.completedStepIds, ['artificial-intelligence-1'])

  const cleared = setLearningStepCompleted(loaded, 'artificial-intelligence-1', false)
  assert.deepEqual(cleared.completedStepIds, [])
  assert.throws(() => setLearningStepCompleted(loaded, 'unknown-step', true), TypeError)
  assert.throws(() => setLearningStepCompleted(loaded, 'artificial-intelligence-1', 'yes'), TypeError)
})

test('path and desk summaries calculate completion percentages', () => {
  const firstPath = LEARNING_PATHS[0]
  const [first, second] = firstPath.levels[0].steps
  let progress = readLearningProgress(new MemoryStorage())
  progress = setLearningStepCompleted(progress, first.id, true)

  assert.deepEqual(getLearningProgressSummary(progress, firstPath), {
    completed: 1,
    total: 6,
    percentage: 17,
  })
  const deskSummary = getLearningDeskProgressSummary(progress)
  assert.equal(deskSummary.completed, 1)
  assert.equal(deskSummary.total, LEARNING_PATHS.length * 6)
  assert.equal(deskSummary.completedPaths, 0)

  progress = setLearningStepCompleted(progress, second.id, true)
  assert.equal(getLearningProgressSummary(progress, firstPath).completed, 2)
})

test('storage writes fail explicitly when storage is unavailable', () => {
  assert.throws(() => writeLearningProgress({ completedStepIds: [] }, null), /Local storage is unavailable/)
})
