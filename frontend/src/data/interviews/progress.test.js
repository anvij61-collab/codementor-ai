import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getInterviewProgressSummary,
  readInterviewProgress,
  setInterviewQuestionStatus,
  writeInterviewProgress,
} from './progress.js'
import { INTERVIEW_QUESTIONS } from './questions.js'

class MemoryStorage {
  values = new Map()

  getItem(key) {
    return this.values.get(key) ?? null
  }

  setItem(key, value) {
    this.values.set(key, value)
  }
}

test('question status persists independently and opening progress does not mark a question', () => {
  const storage = new MemoryStorage()
  const initial = readInterviewProgress(storage)
  assert.deepEqual(initial.statuses, {})

  const attempted = setInterviewQuestionStatus(initial, 'java-jvm-jre-jdk', 'attempted')
  const completed = setInterviewQuestionStatus(attempted, 'java-string-immutability', 'completed')
  writeInterviewProgress(completed, storage)

  const restored = readInterviewProgress(storage)
  assert.equal(restored.statuses['java-jvm-jre-jdk'], 'attempted')
  assert.equal(restored.statuses['java-string-immutability'], 'completed')
  assert.equal(storage.values.has('codementor-dsa-progress'), false)
  assert.equal(storage.values.has('codementor-coding-practice'), false)
})

test('progress can be cleared and only known question statuses are restored', () => {
  const storage = new MemoryStorage()
  const progress = setInterviewQuestionStatus(
    readInterviewProgress(storage),
    'java-jvm-jre-jdk',
    'completed',
  )
  const cleared = setInterviewQuestionStatus(progress, 'java-jvm-jre-jdk', null)
  writeInterviewProgress(
    {
      ...cleared,
      statuses: {
        ...cleared.statuses,
          'unknown-question': 'completed',
        'java-string-immutability': 'not-attempted',
      },
    },
    storage,
  )

  assert.deepEqual(readInterviewProgress(storage).statuses, {})
  assert.throws(
    () => setInterviewQuestionStatus(cleared, 'unknown-question', 'completed'),
    TypeError,
  )
  assert.throws(
    () => setInterviewQuestionStatus(cleared, 'java-jvm-jre-jdk', 'not-attempted'),
    TypeError,
  )
})

test('progress summary counts started and completed questions without counting opens', () => {
  let progress = readInterviewProgress(new MemoryStorage())
  progress = setInterviewQuestionStatus(progress, 'java-jvm-jre-jdk', 'attempted')
  progress = setInterviewQuestionStatus(progress, 'java-string-immutability', 'completed')

  assert.deepEqual(getInterviewProgressSummary(progress, INTERVIEW_QUESTIONS), {
    attempted: 2,
    completed: 1,
    total: INTERVIEW_QUESTIONS.length,
    percentage: Math.round((1 / INTERVIEW_QUESTIONS.length) * 100),
  })
})
