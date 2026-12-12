import { CODING_PROGRESS_STORAGE_KEY } from '../../lib/constants.js'

const EMPTY_PROGRESS = {
  version: 1,
  drafts: {},
  attemptedQuestionIds: [],
  solvedQuestionIds: [],
}

function uniqueStrings(value) {
  return Array.isArray(value)
    ? [...new Set(value.filter((item) => typeof item === 'string'))]
    : []
}

function normalizeProgress(value) {
  if (!value || value.version !== 1 || typeof value !== 'object') {
    return { ...EMPTY_PROGRESS }
  }

  const drafts =
    value.drafts && typeof value.drafts === 'object' && !Array.isArray(value.drafts)
      ? Object.fromEntries(
          Object.entries(value.drafts).filter(
            ([questionId, code]) => typeof questionId === 'string' && typeof code === 'string',
          ),
        )
      : {}

  return {
    version: 1,
    drafts,
    attemptedQuestionIds: uniqueStrings(value.attemptedQuestionIds),
    solvedQuestionIds: uniqueStrings(value.solvedQuestionIds),
  }
}

export function readCodingProgress(storage = globalThis.localStorage) {
  const saved = storage?.getItem(CODING_PROGRESS_STORAGE_KEY)
  if (!saved) return { ...EMPTY_PROGRESS }

  try {
    return normalizeProgress(JSON.parse(saved))
  } catch (error) {
    console.error('Unable to parse saved coding practice progress.', error)
    return { ...EMPTY_PROGRESS }
  }
}

export function writeCodingProgress(progress, storage = globalThis.localStorage) {
  if (!storage) throw new Error('Local storage is unavailable; coding progress was not saved.')
  storage.setItem(CODING_PROGRESS_STORAGE_KEY, JSON.stringify(normalizeProgress(progress)))
}

export function saveCodingDraft(progress, questionId, code) {
  if (!questionId || typeof code !== 'string') {
    throw new TypeError('A question ID and string code are required to save a draft.')
  }
  const current = normalizeProgress(progress)

  return {
    ...current,
    drafts: { ...current.drafts, [questionId]: code },
  }
}

export function recordCodingAttempt(progress, questionId) {
  if (!questionId) throw new TypeError('A question ID is required to record an attempt.')
  const current = normalizeProgress(progress)

  return {
    ...current,
    attemptedQuestionIds: uniqueStrings([...current.attemptedQuestionIds, questionId]),
  }
}

export function recordSuccessfulSubmission(progress, questionId, submission) {
  if (
    submission?.mode !== 'submit' ||
    submission.completed !== true ||
    submission.all_passed !== true
  ) {
    return normalizeProgress(progress)
  }

  const current = recordCodingAttempt(progress, questionId)
  return {
    ...current,
    solvedQuestionIds: uniqueStrings([...current.solvedQuestionIds, questionId]),
  }
}
