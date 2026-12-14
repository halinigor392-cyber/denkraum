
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
                </section>
                <section className="feature-panel">
                  <div className="feature-panel-index">01 / VOCABULARY</div>
                  <div>
                    <h2>Словарный тренажёр готовится</h2>
                    <p>Здесь появятся тематические карточки, примеры употребления и система повторения изученных слов.</p>
                  </div>
                  <span className="feature-status">В разработке</span>
                </section>
                <button className="feature-link" type="button" onClick={() => handleNavigate('grammar')}>Перейти к грамматике <span>↗</span></button>
              </div>
            )}

            {activePage === 'practice' && (
              <div className="dashboard-content feature-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEARNING / ENGLISH</span>
                  <h1>Практика<span>.</span></h1>
                  <p>Применяй знания на практике и постепенно развивай все языковые навыки.</p>
                </section>
                <section className="feature-panel">
                  <div className="feature-panel-index">02 / PRACTICE</div>
                  <div>
                    <h2>Тренажёр упражнений готовится</h2>
                    <p>Раздел будет объединять грамматические задания, чтение, аудирование, письмо и разговорную практику.</p>
                  </div>
                  <span className="feature-status">В разработке</span>
                </section>
                <button className="feature-link" type="button" onClick={() => handleNavigate('grammar')}>Перейти к грамматике <span>↗</span></button>
              </div>
            )}

            {activePage === 'progress' && (
              <div className="dashboard-content feature-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEARNING / ANALYTICS</span>
                  <h1>Мой прогресс<span>.</span></h1>
                  <p>История обучения, результаты занятий и динамика освоения английского языка.</p>
                </section>
                <section className="feature-panel">
                  <div className="feature-panel-index">03 / ANALYTICS</div>
                  <div>
                    <h2>Аналитика обучения готовится</h2>
                    <p>Здесь будут отображаться завершённые уроки, результаты упражнений, сильные стороны и темы для повторения.</p>
                  </div>
                  <span className="feature-status">В разработке</span>
                </section>
                <button className="feature-link" type="button" onClick={() => handleNavigate('dashboard')}>Вернуться на главную <span>↗</span></button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
