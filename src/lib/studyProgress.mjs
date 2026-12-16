const KEY = 'denkraum-study-progress'
export function readStudyProgress(storage = globalThis.localStorage) {
  try {
    const value = storage?.getItem(KEY)
    if (!value) return { cardsReviewed: 0, quizzes: [] }
    const parsed = JSON.parse(value)
    return { cardsReviewed: Number(parsed.cardsReviewed) || 0, quizzes: Array.isArray(parsed.quizzes) ? parsed.quizzes : [] }
  } catch { return { cardsReviewed: 0, quizzes: [] } }
}
export function recordWordReview(storage = globalThis.localStorage) {
  const state = readStudyProgress(storage)
  const next = { ...state, cardsReviewed: state.cardsReviewed + 1 }
  try { storage?.setItem(KEY, JSON.stringify(next)) } catch { /* storage may be disabled */ }
  return next
}
export function recordQuizResult(score, total, storage = globalThis.localStorage, now = new Date()) {
  const state = readStudyProgress(storage)
  const next = { ...state, quizzes: [...state.quizzes, { score, total, date: now.toISOString() }].slice(-100) }
  try { storage?.setItem(KEY, JSON.stringify(next)) } catch { /* storage may be disabled */ }
  return next
}
