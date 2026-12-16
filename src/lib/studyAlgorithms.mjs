export function filterWords(words, level = 'ALL', favourites = [], savedOnly = false) {
  return words.filter((word) => (level === 'ALL' || word.level === level) && (!savedOnly || favourites.includes(word.id)))
}
export function scoreQuiz(answers, questions) {
  return answers.reduce((total, answer, index) => total + (answer === questions[index]?.answer ? 1 : 0), 0)
}
export function nextReviewDate(quality, previousInterval = 0, now = new Date()) {
  const intervals = { again: 0, hard: 1, good: previousInterval === 0 ? 1 : Math.max(2, Math.round(previousInterval * 2.5)), easy: previousInterval === 0 ? 4 : Math.max(4, Math.round(previousInterval * 3.5)) }
  const days = intervals[quality]
  if (days === undefined) throw new Error('Unknown review quality')
  const date = new Date(now)
  date.setDate(date.getDate() + days)
  return date
}
