import { INTERVIEW_QUESTION_MAP } from './questions.js'
import { INTERVIEW_PROGRESS_STORAGE_KEY } from '../../lib/constants.js'

export const INTERVIEW_PROGRESS_STATUSES = ['attempted', 'completed']

function normalizeProgress(value) {
  const statuses =
    value?.statuses && typeof value.statuses === 'object' && !Array.isArray(value.statuses)
      ? value.statuses
      : {}
  const normalized = {}

  for (const [questionId, status] of Object.entries(statuses)) {
    if (
      INTERVIEW_QUESTION_MAP[questionId] &&
      INTERVIEW_PROGRESS_STATUSES.includes(status)
    ) {
      normalized[questionId] = status
    }
  }

  return { version: 1, statuses: normalized }
}

export function readInterviewProgress(storage = globalThis.localStorage) {
  const saved = storage?.getItem(INTERVIEW_PROGRESS_STORAGE_KEY)
  if (!saved) return { version: 1, statuses: {} }

  try {
    return normalizeProgress(JSON.parse(saved))
  } catch (error) {
    console.error('Unable to parse saved interview progress.', error)
    return { version: 1, statuses: {} }
  }
}

export function writeInterviewProgress(progress, storage = globalThis.localStorage) {
  if (!storage) throw new Error('Local storage is unavailable; interview progress was not saved.')
  storage.setItem(INTERVIEW_PROGRESS_STORAGE_KEY, JSON.stringify(normalizeProgress(progress)))
}

export function setInterviewQuestionStatus(progress, questionId, status) {
  if (!INTERVIEW_QUESTION_MAP[questionId]) {
    throw new TypeError('A valid interview question ID is required.')
  }
  if (status !== null && !INTERVIEW_PROGRESS_STATUSES.includes(status)) {
    throw new TypeError('Interview question status must be attempted, completed, or null.')
  }

  const normalized = normalizeProgress(progress)
  const statuses = { ...normalized.statuses }
  if (status === null) {
    delete statuses[questionId]
  } else {
    statuses[questionId] = status
  }

  return { ...normalized, statuses }
}

export function getInterviewProgressSummary(progress, questions) {
  const normalized = normalizeProgress(progress)
  const attempted = Object.values(normalized.statuses).filter((status) =>
    INTERVIEW_PROGRESS_STATUSES.includes(status),
  ).length
  const completed = Object.values(normalized.statuses).filter(
    (status) => status === 'completed',
  ).length

  return {
    attempted,
    completed,
    total: questions.length,
    percentage: questions.length ? Math.round((completed / questions.length) * 100) : 0,
  }
}
