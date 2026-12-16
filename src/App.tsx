
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

import Auth from './components/Auth'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Grammar from './components/Grammar'
import StudyLab from './components/StudyLab'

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
          <img className="wall-building-img wall-building-a" src="/denkraum/assets/petersburg-engraving.webp" alt="" />
          <img className="wall-building-img wall-building-b" src="/denkraum/assets/paris-bridge.webp" alt="" />
          <img className="wall-building-img wall-building-c" src="/denkraum/assets/petersburg-engraving.webp" alt="" />
          <img className="wall-building-img wall-building-d" src="/denkraum/assets/paris-bridge.webp" alt="" />
          <img className="wall-building-img wall-building-e" src="/denkraum/assets/petersburg-engraving.webp" alt="" />
          <img className="wall-building-img wall-building-f" src="/denkraum/assets/paris-bridge.webp" alt="" />
          <img className="wall-building-img wall-building-g" src="/denkraum/assets/petersburg-engraving.webp" alt="" />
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

            {activePage === 'vocabulary' && <StudyLab mode="vocabulary" />}
            {activePage === 'practice' && <StudyLab mode="practice" />}

            {activePage === 'progress' && (
              <div className="dashboard-content feature-page progress-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEARNING / REFLECTION</span>
                  <h1>Мой прогресс<span>.</span></h1>
                  <p>Не просто цифры, а ясное понимание того, что уже освоено и куда двигаться дальше.</p>
                  <nav className="feature-contents" aria-label="Оглавление прогресса">
                    <a href="#progress-overview"><span>01</span> Обзор</a>
                    <a href="#progress-map"><span>02</span> Карта навыков</a>
                    <a href="#progress-principles"><span>03</span> Принципы роста</a>
                  </nav>
                  <div className="feature-hero-foot"><span>SMALL STEPS ADD UP</span><span>REFLECT · IMPROVE · CONTINUE</span></div>
                </section>
                <section className="feature-work-section" id="progress-overview">
                  <div className="feature-section-heading"><span>01 / OVERVIEW</span><h2>Твой путь складывается из шагов.</h2><p>Здесь будут отображаться только реальные результаты, сохранённые в твоём аккаунте.</p></div>
                  <div className="feature-stat-grid"><article><span>ТЕКУЩИЙ УРОВЕНЬ</span><strong>—</strong><small>Определится по результатам обучения</small></article><article><span>ЗАВЕРШЁННЫЕ ТЕМЫ</span><strong>—</strong><small>Появятся после прохождения уроков</small></article><article><span>УЧЕБНЫЕ СЕССИИ</span><strong>—</strong><small>Счётчик подключим к истории занятий</small></article></div>
                </section>
                <section className="feature-work-section" id="progress-map">
                  <div className="feature-section-heading"><span>02 / SKILL MAP</span><h2>Шесть направлений развития.</h2><p>Полная картина владения языком включает знания и умение применять их.</p></div>
                  <div className="progress-skill-map"><div><span>01</span><strong>Grammar</strong><small>Точность и структура</small></div><div><span>02</span><strong>Vocabulary</strong><small>Объём и уместность слов</small></div><div><span>03</span><strong>Reading</strong><small>Понимание письменной речи</small></div><div><span>04</span><strong>Listening</strong><small>Понимание на слух</small></div><div><span>05</span><strong>Writing</strong><small>Ясность и организация текста</small></div><div><span>06</span><strong>Speaking</strong><small>Беглость и выражение мыслей</small></div></div>
                </section>
                <section className="feature-work-section" id="progress-principles">
                  <div className="feature-section-heading"><span>03 / REFLECTION</span><h2>Рост становится заметным.</h2><p>Регулярно возвращайся к сложным темам и отмечай, что стало легче.</p></div>
                  <div className="progress-reflection"><div><span>01 / CONSISTENCY</span><h3>Регулярность</h3><p>Короткие занятия помогают сохранять контакт с языком.</p></div><div><span>02 / MASTERY</span><h3>Осознанность</h3><p>Разбирай причины ошибок, а не только смотри на баллы.</p></div><div><span>03 / MOMENTUM</span><h3>Движение вперёд</h3><p>Возвращайся к пройденному и постепенно повышай сложность.</p></div></div>
                </section>
              </div>
            )}

          </>
        )}
      </main>
    </div>
  )
}
