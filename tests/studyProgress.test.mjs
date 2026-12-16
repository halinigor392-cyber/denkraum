import test from 'node:test'
import assert from 'node:assert/strict'
import { readStudyProgress, recordWordReview, recordQuizResult } from '../src/lib/studyProgress.mjs'
function memoryStorage() { const data = new Map(); return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) } }
test('starts with empty learning progress', () => assert.deepEqual(readStudyProgress(memoryStorage()), { cardsReviewed: 0, quizzes: [] }))
test('counts reviewed vocabulary cards', () => { const storage = memoryStorage(); recordWordReview(storage); recordWordReview(storage); assert.equal(readStudyProgress(storage).cardsReviewed, 2) })
test('persists quiz attempts with timestamp and score', () => { const storage = memoryStorage(); recordQuizResult(6, 8, storage, new Date('2026-12-01T10:00:00Z')); const p = readStudyProgress(storage); assert.equal(p.quizzes[0].score, 6); assert.equal(p.quizzes[0].total, 8) })
test('keeps only the latest 100 attempts', () => { const storage = memoryStorage(); for (let i = 0; i < 105; i++) recordQuizResult(i, 8, storage); assert.equal(readStudyProgress(storage).quizzes.length, 100) })
