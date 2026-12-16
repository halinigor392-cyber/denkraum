import { useMemo, useState } from 'react'
import { readStudyProgress } from '../lib/studyProgress.mjs'
import './StudyProgress.css'
export default function StudyProgress() {
  const [progress] = useState(() => readStudyProgress())
  const attempts = progress.quizzes
  const totalAnswers = attempts.reduce((sum, item) => sum + item.total, 0)
  const correctAnswers = attempts.reduce((sum, item) => sum + item.score, 0)
  const average = totalAnswers ? Math.round(correctAnswers / totalAnswers * 100) : 0
  const latest = useMemo(() => [...attempts].reverse().slice(0, 5), [attempts])
  return <div className="dashboard-content study-progress-page">
    <header className="study-heading"><span className="grammar-eyebrow">YOUR JOURNEY / REFLECTION</span><h1>Мой прогресс<span>.</span></h1><p>Отслеживай практику, возвращайся к сложным темам и замечай собственный рост.</p></header>
    <section className="progress-metrics">
      <article><span>КАРТОЧКИ ПОВТОРЕНЫ</span><strong>{progress.cardsReviewed}</strong><small>Просмотрено в словаре</small></article>
      <article><span>ТЕСТОВ ПРОЙДЕНО</span><strong>{attempts.length}</strong><small>Сохранённые попытки</small></article>
      <article><span>ТОЧНОСТЬ ОТВЕТОВ</span><strong>{totalAnswers ? average + '%' : '—'}</strong><small>{totalAnswers ? correctAnswers + ' из ' + totalAnswers + ' верно' : 'Пройди первый тест'}</small></article>
    </section>
    <section className="progress-history"><div><span className="study-overline">RECENT ACTIVITY</span><h2>Последние тренировки</h2></div>{latest.length ? <div className="progress-attempt-list">{latest.map((item, index) => <article key={item.date + index}><div><strong>Смешанный тест</strong><small>{new Date(item.date).toLocaleString('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })}</small></div><b>{item.score} / {item.total}</b><span>{item.total ? Math.round(item.score / item.total * 100) : 0}%</span></article>)}</div> : <div className="progress-empty"><strong>Твоя история начнётся здесь.</strong><p>Пройди первый тест в разделе «Практика» — результат появится на этой странице.</p></div>}</section>
    <section className="progress-disclaimer"><span>YOUR DATA</span><p>На этом этапе статистика сохраняется в браузере на этом устройстве. Синхронизация между устройствами и сохранение в профиле Supabase — следующий этап разработки.</p></section>
  </div>
}
