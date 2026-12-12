import assert from 'node:assert/strict'
import test from 'node:test'
import {
  ApiError,
  createCodingSubmission,
  fetchCodingExecutionStatus,
} from './api.js'

test('execution configuration errors preserve backend status and code', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        detail: {
          code: 'execution_not_configured',
          message: 'Execution is not configured.',
        },
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    )

  try {
    await assert.rejects(fetchCodingExecutionStatus(), (error) => {
      assert.ok(error instanceof ApiError)
      assert.equal(error.status, 503)
      assert.equal(error.code, 'execution_not_configured')
      assert.equal(error.message, 'Execution is not configured.')
      return true
    })
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('submission API sends the selected question, code, and mode as JSON', async () => {
  const originalFetch = globalThis.fetch
  let request
  globalThis.fetch = async (url, options) => {
    request = { url, options }
    return new Response(JSON.stringify({ submission_id: 'local-id', status: 'queued' }), {
      status: 202,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const submission = {
      question_id: 'two-sum',
      code: 'public class Main {}',
      mode: 'submit',
    }
    const response = await createCodingSubmission(submission)

    assert.equal(request.url, 'http://127.0.0.1:8000/coding/submissions')
    assert.equal(request.options.method, 'POST')
    assert.equal(request.options.headers['Content-Type'], 'application/json')
    assert.deepEqual(JSON.parse(request.options.body), submission)
    assert.equal(response.submission_id, 'local-id')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('network failures are exposed as backend-unreachable errors', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => {
    throw new TypeError('Connection refused')
  }

  try {
    await assert.rejects(fetchCodingExecutionStatus(), (error) => {
      assert.equal(error.code, 'backend_unreachable')
      assert.match(error.message, /FastAPI service is running/)
      return true
    })
  } finally {
    globalThis.fetch = originalFetch
  }
})
