import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getLearningText,
  LEARNING_PATHS,
  LEARNING_PATHS_BY_ID,
} from './paths.js'
import { translations } from '../../i18n/translations.js'

const expectedPathIds = [
  'artificial-intelligence',
  'machine-learning',
  'deep-learning',
  'generative-ai',
  'web-development',
  'data-science',
  'cloud-computing',
  'cybersecurity',
  'app-development',
]

test('all requested learning paths have three ordered levels and localized step content', () => {
  assert.deepEqual(LEARNING_PATHS.map((path) => path.id), expectedPathIds)

  for (const path of LEARNING_PATHS) {
    assert.equal(path.levels.length, 3, path.id)
    assert.ok(path.estimatedHours > 0, path.id)
    assert.ok(path.prerequisites.length > 0, path.id)
    assert.ok(path.levels.every((level) => level.steps.length > 0), path.id)

    for (const step of path.levels.flatMap((level) => level.steps)) {
      for (const field of [step.title, step.description, step.exercise, step.milestone]) {
        assert.ok(field.en, `${path.id}/${step.id} English`)
        assert.ok(field.hi, `${path.id}/${step.id} Hindi`)
        assert.ok(field.hinglish, `${path.id}/${step.id} Hinglish`)
      }
      assert.ok(step.concepts.length > 0, step.id)
    }
  }
})

test('path projects have required fields and external resources use real HTTPS URLs', () => {
  for (const path of LEARNING_PATHS) {
    assert.equal(path.projects.length, 3, path.id)
    for (const project of path.projects) {
      for (const field of ['title', 'description', 'skills', 'stack', 'outcome']) {
        assert.ok(project[field], `${path.id}/${project.id} ${field}`)
      }
      assert.ok(project.milestones.length > 0, project.id)
    }

    assert.ok(path.resources.length >= 2, path.id)
    for (const item of path.resources) {
      assert.equal(item.external, true)
      assert.match(item.url, /^https:\/\//)
    }
  }
})

test('path map and localized text helper resolve known and fallback content', () => {
  const path = LEARNING_PATHS_BY_ID['machine-learning']
  assert.equal(path.id, 'machine-learning')
  assert.equal(getLearningText(path.name, 'hi'), 'मशीन लर्निंग')
  assert.equal(getLearningText({ en: 'English' }, 'hinglish'), 'English')
  assert.equal(getLearningText('Already localized'), 'Already localized')
  assert.equal(getLearningText(null), '')
})

test('Learning Desk interface labels exist in all supported languages', () => {
  const keys = [
    'learningDeskSubtitle',
    'learningPaths',
    'learningEstimatedTime',
    'learningHours',
    'learningPrerequisites',
    'learningLevels',
    'learningProgress',
    'learningStepsCompleted',
    'learningCompletedPaths',
    'learningOpenPath',
    'learningBack',
    'learningPathNotFound',
    'learningMarkComplete',
    'learningMarkIncomplete',
    'learningResources',
    'learningExternalResource',
    'learningProjects',
    'learningProjectSkills',
    'learningProjectStack',
    'learningProjectOutcome',
    'learningProjectMilestones',
    'learningConcepts',
    'learningExercise',
    'learningMilestone',
    'learningSaveError',
    'learningNoResults',
  ]

  for (const language of ['en', 'hi', 'hinglish']) {
    for (const key of keys) {
      assert.equal(typeof translations[language][key], 'string', `${language}.${key}`)
      assert.ok(translations[language][key].length > 0, `${language}.${key}`)
    }
  }
})
