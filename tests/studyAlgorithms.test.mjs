import test from 'node:test'
import assert from 'node:assert/strict'
import { filterWords, scoreQuiz, nextReviewDate } from '../src/lib/studyAlgorithms.mjs'

const words = [{ id: 1, level: 'A1' }, { id: 2, level: 'B2' }, { id: 3, level: 'A1' }]

test('filters vocabulary by CEFR level', () => {
  assert.deepEqual(filterWords(words, 'A1').map((word) => word.id), [1, 3])
})
test('shows only saved words when requested', () => {
  assert.deepEqual(filterWords(words, 'ALL', [2, 3], true).map((word) => word.id), [2, 3])
})
test('scores correct answers and ignores unanswered questions', () => {
  assert.equal(scoreQuiz([1, 0], [{ answer: 1 }, { answer: 2 }]), 1)
})
test('schedules failed cards for immediate review', () => {
  assert.equal(nextReviewDate('again', 4, new Date('2026-01-01T12:00:00Z')).toISOString(), '2026-01-01T12:00:00.000Z')
})
test('increases intervals for successful recall', () => {
  assert.equal(nextReviewDate('good', 4, new Date('2026-01-01T12:00:00Z')).toISOString(), '2026-01-11T12:00:00.000Z')
})
test('rejects unknown review quality', () => {
  assert.throws(() => nextReviewDate('perfect', 1), /Unknown review quality/)
})
