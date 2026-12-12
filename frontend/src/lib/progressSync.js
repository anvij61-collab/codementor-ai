
import { fetchSavedProgress, saveProgressToDatabase } from './api'

import {
  readCodingProgress,
  writeCodingProgress,
} from '../data/coding/progress'

import {
  readDsaProgress,
  writeDsaProgress,
} from '../data/dsa/progress'

import {
  readInterviewProgress,
  writeInterviewProgress,
} from '../data/interviews/progress'

import {
  readLearningProgress,
  writeLearningProgress,
} from '../data/learning/progress'

const SESSION_STORAGE_KEY = 'codementor-session-id'

const progressReaders = {
  coding: readCodingProgress,
  dsa: readDsaProgress,
  interviews: readInterviewProgress,
  learning: readLearningProgress,
}

const progressWriters = {
  coding: writeCodingProgress,
  dsa: writeDsaProgress,
  interviews: writeInterviewProgress,
  learning: writeLearningProgress,
}

const saveTimers = {}

function getSessionId() {
  let sessionId = localStorage.getItem(SESSION_STORAGE_KEY)

  if (!sessionId) {
    sessionId = crypto.randomUUID()
    localStorage.setItem(SESSION_STORAGE_KEY, sessionId)
  }

  return sessionId
}

function mergeProgress(local, cloud) {
  if (Array.isArray(local) && Array.isArray(cloud)) {
    return [...new Set([...cloud, ...local])]
  }

  if (
    local &&
    cloud &&
    typeof local === 'object' &&
    typeof cloud === 'object' &&
    !Array.isArray(local) &&
    !Array.isArray(cloud)
  ) {
    const merged = { ...cloud }

    for (const key of Object.keys(local)) {
      merged[key] =
        key in cloud
          ? mergeProgress(local[key], cloud[key])
          : local[key]
    }

    return merged
  }

  return local ?? cloud
}

export async function syncProgressOnStartup() {
  const sessionId = getSessionId()

  const localProgress = Object.fromEntries(
    Object.entries(progressReaders).map(([key, reader]) => [
      key,
      reader(),
    ]),
  )

  try {
    const result = await fetchSavedProgress(sessionId)
    const cloudProgress = result.progress || {}

    for (const key of Object.keys(progressWriters)) {
      const merged = mergeProgress(
        localProgress[key],
        cloudProgress[key],
      )

      progressWriters[key](merged)
      saveProgressToDatabase(sessionId, key, merged).catch((error) => {
        console.error(`Unable to sync ${key} progress.`, error)
      })
    }
  } catch (error) {
    console.warn(
      'Cloud progress could not be loaded. Local progress will remain available.',
      error,
    )
  }
}

export function queueProgressSave(stateKey, progress) {
  if (!progressWriters[stateKey]) return

  clearTimeout(saveTimers[stateKey])

  saveTimers[stateKey] = setTimeout(async () => {
    try {
      await saveProgressToDatabase(
        getSessionId(),
        stateKey,
        progress,
      )
    } catch (error) {
      console.error(`Unable to save ${stateKey} progress to cloud.`, error)
    }
  }, 500)
}
