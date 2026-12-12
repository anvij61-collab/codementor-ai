import assert from 'node:assert/strict'
import test from 'node:test'
import {
  readCodingProgress,
  recordCodingAttempt,
  recordSuccessfulSubmission,
  saveCodingDraft,
  writeCodingProgress,
} from './progress.js'

class MemoryStorage {
  values = new Map()

  getItem(key) {
    return this.values.get(key) ?? null
  }

  setItem(key, value) {
    this.values.set(key, value)
  }
}

test('code drafts survive a storage round trip without touching DSA progress', () => {
  const storage = new MemoryStorage()
  const progress = saveCodingDraft(readCodingProgress(storage), 'two-sum', 'class Main {}')
  writeCodingProgress(progress, storage)

  const restored = readCodingProgress(storage)
  assert.equal(restored.drafts['two-sum'], 'class Main {}')
  assert.deepEqual(restored.attemptedQuestionIds, [])
  assert.deepEqual(restored.solvedQuestionIds, [])
  assert.equal(storage.values.has('codementor-dsa-progress'), false)
})

test('attempted questions are unique and unsuccessful runs never mark a problem solved', () => {
  let progress = recordCodingAttempt(readCodingProgress(new MemoryStorage()), 'binary-search')
  progress = recordCodingAttempt(progress, 'binary-search')
  progress = recordSuccessfulSubmission(progress, 'binary-search', {
    mode: 'submit',
    completed: true,
    all_passed: false,
  })

  assert.deepEqual(progress.attemptedQuestionIds, ['binary-search'])
  assert.deepEqual(progress.solvedQuestionIds, [])
})

test('only a completed, fully accepted submission records a successful solution', () => {
  const initial = readCodingProgress(new MemoryStorage())
  const runResult = recordSuccessfulSubmission(initial, 'two-sum', {
    mode: 'run',
    completed: true,
    all_passed: true,
  })
  const pendingResult = recordSuccessfulSubmission(initial, 'two-sum', {
    mode: 'submit',
    completed: false,
    all_passed: null,
  })
  const acceptedResult = recordSuccessfulSubmission(initial, 'two-sum', {
    mode: 'submit',
    completed: true,
    all_passed: true,
  })

  assert.deepEqual(runResult.solvedQuestionIds, [])
  assert.deepEqual(pendingResult.solvedQuestionIds, [])
  assert.deepEqual(acceptedResult.solvedQuestionIds, ['two-sum'])
  assert.deepEqual(acceptedResult.attemptedQuestionIds, ['two-sum'])
})
