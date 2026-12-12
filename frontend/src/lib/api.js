const API_BASE = import.meta.env?.VITE_API_URL || 'http://127.0.0.1:8000'

export class ApiError extends Error {
  constructor(message, { status = null, code = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

export function getApiBase() {
  return API_BASE.replace(/\/$/, '')
}

export async function fetchHealth() {
  const response = await fetch(`${getApiBase()}/health`, {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Health check failed (${response.status})`)
  }

  return response.json()
}

async function requestJson(path, options = {}) {
  let response
  const requestOptions = {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  }

  try {
    response = await fetch(`${getApiBase()}${path}`, requestOptions)
  } catch {
    throw new ApiError(
      'The backend could not be reached. Check that the FastAPI service is running.',
      { code: 'backend_unreachable' },
    )
  }

  let result
  try {
    result = await response.json()
  } catch {
    throw new ApiError('The backend returned an invalid response.', {
      status: response.status,
      code: 'invalid_response',
    })
  }

  if (!response.ok) {
    const detail = result?.detail
    throw new ApiError(
      typeof detail === 'string'
        ? detail
        : detail?.message || `The request failed (${response.status}).`,
      { status: response.status, code: detail?.code || 'request_failed' },
    )
  }

  return result
}

export function fetchCodingQuestions() {
  return requestJson('/coding/questions')
}

export function fetchCodingQuestion(questionId) {
  return requestJson(`/coding/questions/${encodeURIComponent(questionId)}`)
}

export function fetchCodingExecutionStatus() {
  return requestJson('/coding/execution/status')
}

export function createCodingSubmission(submission) {
  return requestJson('/coding/submissions', {
    method: 'POST',
    body: JSON.stringify(submission),
  })
}

export function fetchCodingSubmission(submissionId) {
  return requestJson(`/coding/submissions/${encodeURIComponent(submissionId)}`)
}


export function fetchSavedProgress(sessionId) {
  return requestJson(`/database/progress/${encodeURIComponent(sessionId)}`)
}

export function saveProgressToDatabase(sessionId, stateKey, state) {
  return requestJson(
    `/database/progress/${encodeURIComponent(sessionId)}/${stateKey}`,
    {
      method: 'PUT',
      body: JSON.stringify({ state }),
    },
  )
}


