
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

import Auth from './components/Auth'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Grammar from './components/Grammar'

type Page =
  | 'dashboard'
  | 'grammar'
  | 'vocabulary'
  | 'practice'
  | 'progress'

export default function App() {
  const [user, setUser] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [activePage, setActivePage] = useState<Page>('dashboard')
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    let mounted = true

    async function checkUser() {
      try {
        const { data, error } = await supabase.auth.getUser()
        if (error) throw error

        if (mounted) setUser(data.user?.email ?? null)
      } catch {
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    void checkUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user?.email ?? null)
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error('Ошибка выхода из аккаунта:', error.message)
    }
  }

  function handleNavigate(page: string) {
    const allowedPages: Page[] = [
      'dashboard',
      'grammar',
      'vocabulary',
      'practice',
      'progress',
    ]

    if (allowedPages.includes(page as Page)) {
      setActivePage(page as Page)
      setSettingsOpen(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <span className="brand-mark">D</span>
          <p>Загружаем DENKRAUM...</p>
        </div>
      </div>
    )
  }

  if (!user) return <Auth />

  return (
    <div className="app-layout">
      <Header
        user={user}
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenSettings={() => setSettingsOpen((value) => !value)}
      />

      <main className="main-layout" key={settingsOpen ? 'settings' : activePage}>
        <div className="wall-illustrations" aria-hidden="true">
          <img className="wall-sketch wall-sketch-city" src="/denkraum/assets/petersburg-engraving.webp" alt="" />
          <img className="wall-sketch wall-sketch-bridge" src="/denkraum/assets/paris-bridge.webp" alt="" />
        </div>
        {settingsOpen ? (
          <div className="dashboard-content settings-page">
            <section className="settings-panel editorial-panel">
              <span className="dashboard-eyebrow">
                DENKRAUM / ACCOUNT
              </span>

              <h2>Настройки</h2>

              <p>
                Ты вошёл в аккаунт:
                <strong> {user}</strong>
              </p>

              <button
                type="button"
                className="logout-button"
                onClick={handleSignOut}
              >
                Выйти из аккаунта <span>↗</span>
              </button>
            </section>
          </div>
        ) : (
          <>
            {activePage === 'dashboard' && (
              <Dashboard user={user} onNavigate={handleNavigate} />
            )}

            {activePage === 'grammar' && <Grammar />}

            {activePage === 'vocabulary' && (
              <div className="dashboard-content feature-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEARNING / ENGLISH</span>
                  <h1>Словарь<span>.</span></h1>
                  <p>Персональная библиотека английской лексики: слова, выражения, произношение и контекст.</p>
                  <nav className="feature-contents" aria-label="Оглавление словаря">
                    <a href="#vocabulary-library"><span>01</span> Моя библиотека</a>
                    <a href="#vocabulary-review"><span>02</span> Повторение</a>
                    <a href="#vocabulary-themes"><span>03</span> Тематические подборки</a>
                  </nav>
                </section>
                <section className="feature-work-section" id="vocabulary-library">
                  <div className="feature-section-heading"><span>01 / LIBRARY</span><h2>Моя библиотека</h2><p>Слова и выражения, которые ты добавляешь в свой активный словарь.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">Следующий этап разработки</span><h3>Словарная библиотека</h3><p>Здесь появятся карточки с тематическими иллюстрациями, транскрипцией, переводом и примерами.</p></div><span className="feature-panel-mark">Aa</span></div>
                </section>
                <section className="feature-work-section" id="vocabulary-review">
                  <div className="feature-section-heading"><span>02 / REVIEW</span><h2>Повторение</h2><p>Возвращайся к словам, чтобы закреплять их в памяти.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">В разработке</span><h3>Интервальное повторение</h3><p>Система будет подбирать слова для повторения с учётом твоих ответов.</p></div><span className="feature-panel-mark">↻</span></div>
                </section>
                <section className="feature-work-section" id="vocabulary-themes">
                  <div className="feature-section-heading"><span>03 / COLLECTIONS</span><h2>Тематические подборки</h2><p>Лексика по темам, ситуациям и уровням CEFR.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">В разработке</span><h3>Подборки по интересам</h3><p>От повседневного общения до академической и профессиональной лексики.</p></div><span className="feature-panel-mark">✳</span></div>
                </section>
              </div>
            )}

            {activePage === 'practice' && (
              <div className="dashboard-content feature-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEARNING / ENGLISH</span>
                  <h1>Практика<span>.</span></h1>
                  <p>Применяй знания на практике и постепенно развивай все языковые навыки.</p>
                  <nav className="feature-contents" aria-label="Оглавление практики">
                    <a href="#practice-training"><span>01</span> Тренировка</a>
                    <a href="#practice-skills"><span>02</span> Языковые навыки</a>
                    <a href="#practice-history"><span>03</span> Последние занятия</a>
                  </nav>
                </section>
                <section className="feature-work-section" id="practice-training">
                  <div className="feature-section-heading"><span>01 / TRAINING</span><h2>Тренировка</h2><p>Выбирай формат занятия и закрепляй материал.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">Следующий этап разработки</span><h3>Тренажёр упражнений</h3><p>Здесь будут задания с проверкой ответов, объяснениями и персональными рекомендациями.</p></div><span className="feature-panel-mark">01</span></div>
                </section>
                <section className="feature-work-section" id="practice-skills">
                  <div className="feature-section-heading"><span>02 / SKILLS</span><h2>Языковые навыки</h2><p>Чтение, аудирование, письмо и разговорная речь.</p></div>
                  <div className="feature-skill-grid"><article><span>READING</span><h3>Чтение</h3><p>Работа с текстами и пониманием смысла.</p></article><article><span>LISTENING</span><h3>Аудирование</h3><p>Понимание речи на слух и деталей.</p></article><article><span>WRITING</span><h3>Письмо</h3><p>Построение ясных и точных текстов.</p></article><article><span>SPEAKING</span><h3>Говорение</h3><p>Свободное выражение мыслей.</p></article></div>
                </section>
                <section className="feature-work-section" id="practice-history">
                  <div className="feature-section-heading"><span>03 / HISTORY</span><h2>Последние занятия</h2><p>Возвращайся к пройденным упражнениям и разбирай ошибки.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">В разработке</span><h3>История тренировок</h3><p>Результаты, правильные ответы и рекомендации будут сохраняться здесь.</p></div><span className="feature-panel-mark">↗</span></div>
                </section>
              </div>
            )}

            {activePage === 'progress' && (
              <div className="dashboard-content feature-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEARNING / ANALYTICS</span>
                  <h1>Мой прогресс<span>.</span></h1>
                  <p>История обучения, результаты занятий и динамика освоения английского языка.</p>
                  <nav className="feature-contents" aria-label="Оглавление прогресса">
                    <a href="#progress-overview"><span>01</span> Обзор</a>
                    <a href="#progress-skills"><span>02</span> Навыки</a>
                    <a href="#progress-activity"><span>03</span> Активность</a>
                  </nav>
                </section>
                <section className="feature-work-section" id="progress-overview">
                  <div className="feature-section-heading"><span>01 / OVERVIEW</span><h2>Обзор обучения</h2><p>Общая картина твоего движения к следующему уровню.</p></div>
                  <div className="feature-stat-grid"><article><span>УРОВЕНЬ</span><strong>—</strong><small>Будет рассчитан по результатам обучения</small></article><article><span>ЗАВЕРШЕНО УРОКОВ</span><strong>0</strong><small>Здесь появится история завершения</small></article><article><span>ВРЕМЯ ОБУЧЕНИЯ</span><strong>—</strong><small>Учёт времени занятий</small></article></div>
                </section>
                <section className="feature-work-section" id="progress-skills">
                  <div className="feature-section-heading"><span>02 / SKILLS</span><h2>Карта навыков</h2><p>Сильные стороны и направления, которым стоит уделить внимание.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">В разработке</span><h3>Баланс языковых навыков</h3><p>Отдельная аналитика грамматики, словарного запаса, чтения, аудирования, письма и говорения.</p></div><span className="feature-panel-mark">✳</span></div>
                </section>
                <section className="feature-work-section" id="progress-activity">
                  <div className="feature-section-heading"><span>03 / ACTIVITY</span><h2>История активности</h2><p>Твои занятия, результаты и возвращение к сложным темам.</p></div>
                  <div className="feature-panel feature-empty-panel"><div><span className="feature-status">В разработке</span><h3>Календарь занятий</h3><p>История учебной активности и динамика регулярности.</p></div><span className="feature-panel-mark">↗</span></div>
                </section>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
