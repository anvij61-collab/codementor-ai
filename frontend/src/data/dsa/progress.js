import { DSA_TOPICS, DSA_TOPIC_MAP } from './index'
import { DSA_PROGRESS_STORAGE_KEY } from '../../lib/constants'

const EMPTY_PROGRESS = { version: 2, topics: {} }
const PROGRESS_FIELDS = {
  concepts: 'completedConceptIds',
  algorithms: 'learnedAlgorithmIds',
  questions: 'attemptedQuestionIds',
}

function getTopicUnitIds(topic, field) {
  return (topic[field] || []).map((unit) => unit.id)
}

function normalizeTopicProgress(topic, savedProgress = {}) {
  const topicProgress =
    savedProgress && typeof savedProgress === 'object' && !Array.isArray(savedProgress)
      ? savedProgress
      : {}
  const normalizeIds = (field, progressField) => {
    const allowedIds = new Set(getTopicUnitIds(topic, field))
    const savedIds = topicProgress[progressField]
    return Array.isArray(savedIds)
      ? [...new Set(savedIds.filter((id) => typeof id === 'string' && allowedIds.has(id)))]
      : []
  }

  return {
    completedConceptIds: normalizeIds('concepts', 'completedConceptIds'),
    learnedAlgorithmIds: normalizeIds('algorithms', 'learnedAlgorithmIds'),
    attemptedQuestionIds: normalizeIds('questions', 'attemptedQuestionIds'),
  }
}

function completedTopicProgress(topic) {
  return {
    completedConceptIds: getTopicUnitIds(topic, 'concepts'),
    learnedAlgorithmIds: getTopicUnitIds(topic, 'algorithms'),
    attemptedQuestionIds: getTopicUnitIds(topic, 'questions'),
  }
}

function normalizeProgress(value) {
  const topics = {}

  for (const topic of DSA_TOPICS) {
    const savedTopic = value.topics[topic.id]
    if (savedTopic) {
      topics[topic.id] = normalizeTopicProgress(topic, savedTopic)
    }
  }

  return { version: 2, topics }
}

export function readDsaProgress() {
  const savedProgress = localStorage.getItem(DSA_PROGRESS_STORAGE_KEY)
  if (!savedProgress) return EMPTY_PROGRESS

  let parsedProgress
  try {
    parsedProgress = JSON.parse(savedProgress)
  } catch (error) {
    console.error('Unable to parse saved DSA progress.', error)
    return EMPTY_PROGRESS
  }

  if (Array.isArray(parsedProgress)) {
    const topics = {}
    for (const topicId of parsedProgress) {
      const topic = DSA_TOPIC_MAP[topicId]
      if (topic) topics[topicId] = completedTopicProgress(topic)
    }
    return { version: 2, topics }
  }

  if (
    parsedProgress &&
    parsedProgress.version === 2 &&
    parsedProgress.topics &&
    typeof parsedProgress.topics === 'object' &&
    !Array.isArray(parsedProgress.topics)
  ) {
    return normalizeProgress(parsedProgress)
  }

  console.error('Saved DSA progress has an unsupported format and was ignored.')
  return EMPTY_PROGRESS
}

export function writeDsaProgress(progress) {
  localStorage.setItem(DSA_PROGRESS_STORAGE_KEY, JSON.stringify(progress))
}

export function toggleDsaProgressUnit(progress, topic, section, unitId) {
  const progressField = PROGRESS_FIELDS[section]
  if (!progressField) {
    throw new Error(`Unsupported DSA progress section: ${section}`)
  }

  const currentTopicProgress = normalizeTopicProgress(topic, progress.topics[topic.id])
  const completedIds = currentTopicProgress[progressField]
  const nextCompletedIds = completedIds.includes(unitId)
    ? completedIds.filter((id) => id !== unitId)
    : [...completedIds, unitId]

  return {
    ...progress,
    topics: {
      ...progress.topics,
      [topic.id]: {
        ...currentTopicProgress,
        [progressField]: nextCompletedIds,
      },
    },
  }
}

export function getTopicProgress(topic, savedProgress) {
  const progress = normalizeTopicProgress(topic, savedProgress)
  const completedUnits =
    progress.completedConceptIds.length +
    progress.learnedAlgorithmIds.length +
    progress.attemptedQuestionIds.length
  const totalUnits =
    getTopicUnitIds(topic, 'concepts').length +
    getTopicUnitIds(topic, 'algorithms').length +
    getTopicUnitIds(topic, 'questions').length

  return {
    ...progress,
    completedUnits,
    totalUnits,
    percentage: totalUnits ? Math.round((completedUnits / totalUnits) * 100) : 0,
    isComplete: totalUnits > 0 && completedUnits === totalUnits,
  }
}

export function getOverallDsaProgress(topics, savedProgress) {
  const totals = topics.reduce(
    (result, topic) => {
      const progress = getTopicProgress(topic, savedProgress.topics[topic.id])
      result.completedUnits += progress.completedUnits
      result.totalUnits += progress.totalUnits
      result.completedTopics += Number(progress.isComplete)
      return result
    },
    { completedUnits: 0, totalUnits: 0, completedTopics: 0 },
  )

  return {
    ...totals,
    percentage: totals.totalUnits ? Math.round((totals.completedUnits / totals.totalUnits) * 100) : 0,
  }
}
