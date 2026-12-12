import { LEARNING_PATHS, LEARNING_PATHS_BY_ID } from './paths.js'
import { LEARNING_DESK_PROGRESS_STORAGE_KEY } from '../../lib/constants.js'

const LEARNING_STEP_IDS = new Set(
  LEARNING_PATHS.flatMap((path) => path.levels.flatMap((level) => level.steps.map((step) => step.id))),
)

function normalizeProgress(value) {
  const completedStepIds = Array.isArray(value?.completedStepIds)
    ? [...new Set(value.completedStepIds.filter((id) => LEARNING_STEP_IDS.has(id)))]
    : []
  return { version: 1, completedStepIds }
}

export function readLearningProgress(storage = globalThis.localStorage) {
  const saved = storage?.getItem(LEARNING_DESK_PROGRESS_STORAGE_KEY)
  if (!saved) return { version: 1, completedStepIds: [] }

  try {
    return normalizeProgress(JSON.parse(saved))
  } catch (error) {
    console.error('Unable to parse saved Learning Desk progress.', error)
    return { version: 1, completedStepIds: [] }
  }
}

export function writeLearningProgress(progress, storage = globalThis.localStorage) {
  if (!storage) throw new Error('Local storage is unavailable; Learning Desk progress was not saved.')
  storage.setItem(LEARNING_DESK_PROGRESS_STORAGE_KEY, JSON.stringify(normalizeProgress(progress)))
}

export function setLearningStepCompleted(progress, stepId, completed) {
  if (!LEARNING_STEP_IDS.has(stepId)) {
    throw new TypeError('A valid Learning Desk step ID is required.')
  }
  if (typeof completed !== 'boolean') {
    throw new TypeError('Learning Desk completion status must be a boolean.')
  }

  const normalized = normalizeProgress(progress)
  const ids = new Set(normalized.completedStepIds)
  if (completed) ids.add(stepId)
  else ids.delete(stepId)
  return { ...normalized, completedStepIds: [...ids] }
}

export function getLearningProgressSummary(progress, path) {
  if (!LEARNING_PATHS_BY_ID[path?.id]) {
    throw new TypeError('A valid Learning Desk path is required.')
  }

  const normalized = normalizeProgress(progress)
  const steps = path.levels.flatMap((level) => level.steps)
  const completed = steps.filter((step) => normalized.completedStepIds.includes(step.id)).length
  return {
    completed,
    total: steps.length,
    percentage: steps.length ? Math.round((completed / steps.length) * 100) : 0,
  }
}

export function getLearningDeskProgressSummary(progress) {
  const summaries = LEARNING_PATHS.map((path) => getLearningProgressSummary(progress, path))
  const completed = summaries.reduce((total, summary) => total + summary.completed, 0)
  const total = summaries.reduce((sum, summary) => sum + summary.total, 0)
  return {
    completed,
    total,
    percentage: total ? Math.round((completed / total) * 100) : 0,
    completedPaths: summaries.filter((summary) => summary.percentage === 100).length,
    pathCount: LEARNING_PATHS.length,
  }
}
