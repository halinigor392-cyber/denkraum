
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
              <div className="dashboard-content feature-page vocabulary-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">LEXICON / COLLECTIONS</span>
                  <h1>Словарь<span>.</span></h1>
                  <p>Собирай точные слова, замечай оттенки значений и превращай новую лексику в естественную часть своей речи.</p>
                  <nav className="feature-contents" aria-label="Оглавление словаря">
                    <a href="#vocabulary-daily"><span>01</span> Слово дня</a>
                    <a href="#vocabulary-library"><span>02</span> Моя библиотека</a>
                    <a href="#vocabulary-themes"><span>03</span> Тематические коллекции</a>
                    <a href="#vocabulary-method"><span>04</span> Как учить слова</a>
                  </nav>
                  <div className="feature-hero-foot"><span>BUILD YOUR VOCABULARY</span><span>WORDS · MEANING · CONTEXT</span></div>
                </section>
                <section className="feature-work-section vocabulary-daily" id="vocabulary-daily">
                  <div className="feature-section-heading"><span>01 / WORD OF THE DAY</span><h2>Одно слово. Несколько оттенков.</h2><p>Изучай лексику не изолированно, а вместе с контекстом и примерами.</p></div>
                  <article className="vocabulary-word-feature">
                    <div className="vocabulary-word-main"><span className="feature-status">B2 · ADJECTIVE</span><h3>Subtle</h3><span className="vocabulary-phonetic">/ˈsʌt.əl/</span><p className="vocabulary-translation">тонкий · едва заметный · изысканный</p><p>Not obvious or easy to notice; expressed in a delicate way.</p><blockquote>There is a subtle difference between being confident and being arrogant.</blockquote></div>
                    <div className="vocabulary-word-aside"><span className="vocabulary-aside-mark">Aa</span><span>IN CONTEXT</span><strong>subtle change</strong><strong>subtle sense of humour</strong><strong>subtle distinction</strong></div>
                  </article>
                </section>
                <section className="feature-work-section" id="vocabulary-library">
                  <div className="feature-section-heading"><span>02 / PERSONAL LIBRARY</span><h2>Твоя библиотека</h2><p>Организуй слова по уровню, теме и личным учебным целям.</p></div>
                  <div className="vocabulary-library-layout">
                    <div className="vocabulary-library-intro"><span className="vocabulary-library-symbol">✳</span><h3>Words worth keeping.</h3><p>В библиотеке будут храниться новые слова, транскрипции, переводы, примеры и заметки. Каждое слово можно будет отметить как знакомое или отправить на повторение.</p><a href="#vocabulary-method">Принцип изучения <span>↗</span></a></div>
                    <div className="vocabulary-sample-list">
                      <article><span>B1</span><div><strong>Reliable</strong><small>/rɪˈlaɪ.ə.bəl/ · надёжный</small></div><em>ADJECTIVE</em></article>
                      <article><span>B2</span><div><strong>Overwhelming</strong><small>/ˌəʊ.vəˈwel.mɪŋ/ · подавляющий</small></div><em>ADJECTIVE</em></article>
                      <article><span>C1</span><div><strong>To reinforce</strong><small>/ˌriː.ɪnˈfɔːs/ · укреплять</small></div><em>VERB</em></article>
                    </div>
                  </div>
                </section>
                <section className="feature-work-section" id="vocabulary-themes">
                  <div className="feature-section-heading"><span>03 / THEMATIC COLLECTIONS</span><h2>Исследуй язык по темам.</h2><p>Подборки помогают запоминать лексику смысловыми группами.</p></div>
                  <div className="feature-skill-grid vocabulary-collections">
                    <article><span>01 / EVERYDAY</span><h3>Everyday life</h3><p>Повседневные ситуации, общение, привычки и бытовые дела.</p><small>A1 — B2 · 12 COLLECTIONS</small></article>
                    <article><span>02 / IDEAS</span><h3>Ideas & opinions</h3><p>Аргументация, дискуссии, согласие и несогласие.</p><small>B1 — C1 · 8 COLLECTIONS</small></article>
                    <article><span>03 / TRAVEL</span><h3>Travel & places</h3><p>Города, маршруты, культура и впечатления от путешествий.</p><small>A2 — C1 · 9 COLLECTIONS</small></article>
                    <article><span>04 / ACADEMIC</span><h3>Academic English</h3><p>Точная лексика для эссе, исследований и сложных текстов.</p><small>B2 — C2 · 10 COLLECTIONS</small></article>
                  </div>
                </section>
                <section className="feature-work-section" id="vocabulary-method">
                  <div className="feature-section-heading"><span>04 / LEARNING METHOD</span><h2>Запоминать — значит использовать.</h2><p>Повторение, ассоциации и собственные примеры помогают перевести слова в активный запас.</p></div>
                  <div className="vocabulary-method-row"><div><span>01</span><strong>Notice</strong><p>Заметь новое слово в тексте или разговоре.</p></div><div><span>02</span><strong>Understand</strong><p>Разбери значение, произношение и контекст.</p></div><div><span>03</span><strong>Use</strong><p>Составь собственный пример и используй слово.</p></div><div><span>04</span><strong>Review</strong><p>Вернись к слову через интервалы.</p></div></div>
                </section>
              </div>
            )}

            {activePage === 'practice' && (
              <div className="dashboard-content feature-page practice-page">
                <section className="feature-hero">
                  <span className="grammar-eyebrow">ACTIVE LEARNING / TRAINING</span>
                  <h1>Практика<span>.</span></h1>
                  <p>Язык становится твоим, когда ты используешь его. Читай, слушай, пиши и говори — регулярно и осознанно.</p>
                  <nav className="feature-contents" aria-label="Оглавление практики">
                    <a href="#practice-skills"><span>01</span> Четыре навыка</a>
                    <a href="#practice-formats"><span>02</span> Форматы занятий</a>
                    <a href="#practice-session"><span>03</span> Структура тренировки</a>
                    <a href="#practice-feedback"><span>04</span> Обратная связь</a>
                  </nav>
                  <div className="feature-hero-foot"><span>LEARN BY DOING</span><span>READ · LISTEN · WRITE · SPEAK</span></div>
                </section>
                <section className="feature-work-section" id="practice-skills">
                  <div className="feature-section-heading"><span>01 / THE FOUR SKILLS</span><h2>Четыре стороны владения языком.</h2><p>Каждый навык развивается отдельно, но работает вместе с остальными.</p></div>
                  <div className="practice-skill-list">
                    <article><span className="practice-skill-number">01</span><div><small>INPUT / TEXT</small><h3>Reading</h3><p>Работа с короткими текстами, статьями и сложными материалами. Поиск главной мысли, деталей и позиции автора.</p><a href="#practice-formats">Explore reading <span>↗</span></a></div><span className="practice-glyph">R</span></article>
                    <article><span className="practice-skill-number">02</span><div><small>INPUT / AUDIO</small><h3>Listening</h3><p>Понимание естественной речи, акцентов, интонации и деталей. Постепенный переход к более сложным аудиоматериалам.</p><a href="#practice-formats">Explore listening <span>↗</span></a></div><span className="practice-glyph">L</span></article>
                    <article><span className="practice-skill-number">03</span><div><small>OUTPUT / TEXT</small><h3>Writing</h3><p>Предложения, сообщения, эссе и аргументированные тексты с разбором структуры и точности языка.</p><a href="#practice-formats">Explore writing <span>↗</span></a></div><span className="practice-glyph">W</span></article>
                    <article><span className="practice-skill-number">04</span><div><small>OUTPUT / SPEECH</small><h3>Speaking</h3><p>Ответы на вопросы, монологи и диалоги. Работа над беглостью, словарём и ясностью выражения мыслей.</p><a href="#practice-formats">Explore speaking <span>↗</span></a></div><span className="practice-glyph">S</span></article>
                  </div>
                </section>
                <section className="feature-work-section" id="practice-formats">
                  <div className="feature-section-heading"><span>02 / EXERCISE FORMATS</span><h2>Разные способы тренироваться.</h2><p>Чередуй форматы, чтобы знания не оставались только теорией.</p></div>
                  <div className="feature-skill-grid practice-formats"><article><span>GRAMMAR IN USE</span><h3>Грамматика в контексте</h3><p>Выбирай конструкцию и используй её в реальных предложениях.</p></article><article><span>VOCABULARY</span><h3>Активная лексика</h3><p>Подбирай точные слова, синонимы и устойчивые выражения.</p></article><article><span>COMPREHENSION</span><h3>Понимание смысла</h3><p>Работай с текстом или аудио, находи аргументы и детали.</p></article><article><span>PRODUCTION</span><h3>Своя мысль</h3><p>Формулируй идеи письменно и устно, а затем улучшай ответ.</p></article></div>
                </section>
                <section className="feature-work-section" id="practice-session">
                  <div className="feature-section-heading"><span>03 / A STUDY SESSION</span><h2>Одна тренировка — ясная цель.</h2><p>Небольшая последовательность помогает заниматься осмысленно.</p></div>
                  <div className="practice-session-flow"><div><span>01 · WARM UP</span><strong>Вспомни</strong><p>Коротко повтори знакомый материал.</p></div><i>→</i><div><span>02 · FOCUS</span><strong>Изучи</strong><p>Разберись с одной конкретной задачей.</p></div><i>→</i><div><span>03 · APPLY</span><strong>Примени</strong><p>Используй знания в новом контексте.</p></div><i>→</i><div><span>04 · REFLECT</span><strong>Закрепи</strong><p>Разбери ошибки и выбери следующий шаг.</p></div></div>
                </section>
                <section className="feature-work-section" id="practice-feedback">
                  <div className="feature-section-heading"><span>04 / FEEDBACK</span><h2>Понимай не только результат.</h2><p>Полезная обратная связь объясняет, что уже получается и над чем работать дальше.</p></div>
                  <div className="practice-feedback-panel"><span className="feature-status">FEEDBACK PRINCIPLES</span><h3>Score is only the beginning.</h3><div className="practice-feedback-grid"><div><strong>Результат</strong><p>Баллы и критерии выполнения.</p></div><div><strong>Разбор</strong><p>Правильный вариант и объяснение.</p></div><div><strong>Рекомендации</strong><p>Конкретные шаги для улучшения.</p></div></div></div>
                </section>
              </div>
            )}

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
