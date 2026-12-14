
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
          <svg className="wall-building wall-building-paris wall-building-a" viewBox="0 0 420 520">
            <g fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
              <path d="M42 474V190l28-20 18-76 38-30 34 30 16 76 27 20v284M48 190h149M76 170h116M91 94l35-48 35 48M105 76h42M126 47V25"/>
              <path d="M70 210h146M70 286h146M70 362h146M70 438h146M86 210v264M126 210v264M166 210v264M206 210v264"/>
              <path d="M91 228h23v37H91zM130 228h23v37h-23zM170 228h23v37h-23zM91 304h23v37H91zM130 304h23v37h-23zM170 304h23v37h-23zM91 380h23v37H91zM130 380h23v37h-23zM170 380h23v37h-23z"/>
              <path d="M60 192l26-18h106l27 18M62 278h151M62 354h151M62 430h151M34 474h190M26 486h208"/>
              <path d="M242 474V250l24-18h95l26 18v224M254 250h119M254 310h119M254 370h119M254 430h119M271 250v224M312 250v224M354 250v224"/>
              <path d="M276 267h22v29h-22zM319 267h22v29h-22zM276 327h22v29h-22zM319 327h22v29h-22zM276 387h22v29h-22zM319 387h22v29h-22z"/>
              <path d="M252 232l61-42 61 42M278 190l35-36 36 36M313 154v-34M305 120h16M239 486h157"/>
              <path d="M18 474c28-18 45-18 67 0M365 474c18-20 33-23 48-4M16 492c28-9 48-9 73 0M355 492c24-10 42-10 59 0"/>
              <path d="M18 155c20-24 40-28 59-12M354 95c19-18 36-19 54-4M29 130l-8-13m17 5-2-17m345 31 9-12m-22 4 1-16"/>
            </g>
          </svg>
          <svg className="wall-building wall-building-spire wall-building-b" viewBox="0 0 360 560">
            <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M180 24l-22 112h44L180 24zM169 136v34h22v-34M150 170h60v38h-60zM139 208h82v28h-82zM126 236h108v240H126z"/>
              <path d="M150 236v240M180 236v240M210 236v240M126 286h108M126 336h108M126 386h108M126 436h108"/>
              <path d="M159 250h15v25h-15zM186 250h15v25h-15zM159 300h15v25h-15zM186 300h15v25h-15zM159 350h15v25h-15zM186 350h15v25h-15zM159 400h15v25h-15zM186 400h15v25h-15z"/>
              <path d="M96 476V300l30-24M234 276l30 24v176M96 320h30M234 320h30M96 372h30M234 372h30M96 424h30M234 424h30"/>
              <path d="M78 476h204M62 490h236M142 208v-20h76v20M150 188l30-38 30 38M180 24V8m-8 16h16"/>
              <path d="M40 476c16-26 32-35 56-34M264 442c24-2 42 8 56 34M22 500c35-12 60-12 94 0M224 500c36-12 67-12 104 0"/>
            </g>
          </svg>
          <svg className="wall-building wall-building-arcade wall-building-c" viewBox="0 0 480 360">
            <g fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
              <path d="M28 300V108l48-34h330l48 34v192M28 108h426M48 130h388M48 292h388M18 310h444"/>
              <path d="M48 130v162M112 130v162M176 130v162M240 130v162M304 130v162M368 130v162M432 130v162"/>
              <path d="M48 292v-60a32 32 0 0 1 64 0v60M112 292v-60a32 32 0 0 1 64 0v60M176 292v-60a32 32 0 0 1 64 0v60M240 292v-60a32 32 0 0 1 64 0v60M304 292v-60a32 32 0 0 1 64 0v60M368 292v-60a32 32 0 0 1 64 0v60"/>
              <path d="M82 74l42-38h232l42 38M124 36V18h232v18M146 18v-8h188v8M70 150h340M70 166h340M70 182h340"/>
              <path d="M80 148h24v28H80zM144 148h24v28h-24zM208 148h24v28h-24zM272 148h24v28h-24zM336 148h24v28h-24z"/>
            </g>
          </svg>
          <svg className="wall-building wall-building-paris wall-building-d" viewBox="0 0 420 520">
            <g fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
              <path d="M38 480V208l38-30h270l38 30v272M38 208h346M58 230h306M58 310h306M58 390h306M58 470h306"/>
              <path d="M76 230v250M142 230v250M208 230v250M274 230v250M340 230v250"/>
              <path d="M89 248h34v42H89zM155 248h34v42h-34zM221 248h34v42h-34zM287 248h34v42h-34zM89 328h34v42H89zM155 328h34v42h-34zM221 328h34v42h-34zM287 328h34v42h-34z"/>
              <path d="M82 178l46-54h164l46 54M128 124V94h164v30M153 94l52-55 52 55M205 39V20M194 20h22"/>
              <path d="M24 480h372M12 494h396M52 508h320"/>
            </g>
          </svg>
          <svg className="wall-building wall-building-spire wall-building-e" viewBox="0 0 360 560">
            <g fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
              <path d="M180 18l-18 104h36L180 18zM166 122v30h28v-30M145 152h70v44h-70zM130 196h100v280H130z"/>
              <path d="M130 246h100M130 296h100M130 346h100M130 396h100M130 446h100M155 196v280M180 196v280M205 196v280"/>
              <path d="M157 210h17v24h-17zM186 210h17v24h-17zM157 260h17v24h-17zM186 260h17v24h-17zM157 310h17v24h-17zM186 310h17v24h-17zM157 360h17v24h-17zM186 360h17v24h-17z"/>
              <path d="M88 476V280l42-26M230 254l42 26v196M70 476h220M56 490h248M180 18V4"/>
              <path d="M32 476c24-28 42-34 56-30M272 446c22-4 42 7 56 30M20 504c40-12 68-12 104 0M236 504c38-12 70-12 104 0"/>
            </g>
          </svg>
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
