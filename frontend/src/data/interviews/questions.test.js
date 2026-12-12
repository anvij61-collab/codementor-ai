import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getInterviewText,
  INTERVIEW_CATEGORIES,
  INTERVIEW_QUESTIONS,
} from './questions.js'

test('all requested interview categories have multiple topic-wise questions', () => {
  assert.equal(INTERVIEW_CATEGORIES.length, 13)

  for (const category of INTERVIEW_CATEGORIES) {
    const categoryQuestions = INTERVIEW_QUESTIONS.filter(
      (item) => item.categoryId === category.id,
    )
    assert.ok(categoryQuestions.length >= 2, `${category.id} should have at least two questions`)
    assert.ok(
      new Set(categoryQuestions.map((item) => getInterviewText(item.topic))).size >= 2,
      `${category.id} should cover multiple topics`,
    )
  }
})

test('each question has localized learning content, difficulty, practical example, and follow-ups', () => {
  const validDifficulties = new Set(['easy', 'medium', 'hard'])

  for (const item of INTERVIEW_QUESTIONS) {
    assert.ok(validDifficulties.has(item.difficulty), `${item.id} has a valid difficulty`)
    for (const field of ['title', 'topic', 'statement', 'answer', 'simple', 'example']) {
      for (const language of ['en', 'hi', 'hinglish']) {
        assert.ok(
          getInterviewText(item[field], language).trim().length > 0,
          `${item.id}.${field} should have ${language} content`,
        )
      }
    }
    assert.ok(item.followUps.length > 0, `${item.id} should include follow-ups`)
    assert.ok(item.followUps.every((followUp) => getInterviewText(followUp).trim()))
  }
})

test('localized text falls back to English for an unsupported language', () => {
  assert.equal(
    getInterviewText({ en: 'English text', hi: 'हिंदी' }, 'unknown'),
    'English text',
  )
})
