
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
