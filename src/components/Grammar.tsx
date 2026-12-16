
import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

type GrammarTopic = {
  id: string
  slug: string
  title: string
  cefr_level: string | null
  summary: string | null
  structure: string | null
}

const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

const levelDescriptions: Record<string, string> = {
  A1: 'Начальный уровень',
  A2: 'Элементарный уровень',
  B1: 'Средний уровень',
  B2: 'Выше среднего',
  C1: 'Продвинутый уровень',
  C2: 'Профессиональное владение',
}

export default function Grammar() {
  const [topics, setTopics] = useState<GrammarTopic[]>([])
  const [selectedLevel, setSelectedLevel] = useState('ALL')
  const [search, setSearch] = useState('')
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [practiceDraft, setPracticeDraft] = useState<Record<string, string>>({})
  const [showPracticeHint, setShowPracticeHint] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadTopics() {
      setLoading(true)
      setError('')

      try {
        const { data, error } = await supabase
          .from('grammar_topics')
          .select(`
            id,
            slug,
            title,
            cefr_level,
            summary,
            structure,
            languages!inner(code)
          `)
          .eq('languages.code', 'en')
          .eq('explanation_language_code', 'ru')
          .eq('is_published', true)
          .order('sort_order')

        if (error) throw error

        if (!cancelled) {
          setTopics(data ?? [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Не удалось загрузить грамматические темы.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadTopics()

    return () => {
      cancelled = true
    }
  }, [])

  const filteredTopics = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return topics.filter((topic) => {
      const matchesLevel =
        selectedLevel === 'ALL' ||
        topic.cefr_level === selectedLevel

      const text = [
        topic.title,
        topic.summary ?? '',
        topic.structure ?? '',
        topic.slug,
      ]
        .join(' ')
        .toLowerCase()

      return matchesLevel && text.includes(normalizedSearch)
    })
  }, [topics, selectedLevel, search])

  const levelCounts = useMemo(() => {
    return topics.reduce<Record<string, number>>((counts, topic) => {
      if (topic.cefr_level) {
        counts[topic.cefr_level] = (counts[topic.cefr_level] ?? 0) + 1
      }

      return counts
    }, {})
  }, [topics])

  return (
    <div className="grammar-page">
      <section className="grammar-hero">
        <div className="grammar-heading">
          <span className="grammar-eyebrow">LEARNING / ENGLISH</span>
          <h1>Грамматика<span>.</span></h1>
          <p>
            Понятный маршрут от первых английских фраз до уверенного
            владения сложными конструкциями.
          </p>
          <div className="grammar-overview">
            <div className="grammar-overview-item">
              <span className="grammar-overview-value">{topics.length}</span>
              <span className="grammar-overview-label">Грамматических тем</span>
            </div>
            <div className="grammar-overview-item">
              <span className="grammar-overview-value">6</span>
              <span className="grammar-overview-label">Уровней CEFR</span>
            </div>
          </div>
        </div>

        <div className="grammar-illustration" aria-hidden="true">
          <svg viewBox="0 0 660 470" role="presentation" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="archWash" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#66876b" stopOpacity=".08" />
                <stop offset="1" stopColor="#66876b" stopOpacity=".025" />
              </linearGradient>
            </defs>
            <circle cx="344" cy="224" r="178" fill="none" stroke="#66876b" strokeWidth="1.2" strokeDasharray="3 9" />
            <circle cx="344" cy="224" r="150" fill="none" stroke="#78947b" strokeWidth="1" />
            <path d="M48 391H615" stroke="#66876b" strokeWidth="2" fill="none" />
            <path d="M82 390V264h68v126M94 264v-28h44v28M91 290h50M91 316h50M91 342h50M106 390v-27h26v27" fill="url(#archWash)" stroke="#66876b" strokeWidth="2" />
            <path d="M164 390V205h105v185M177 205v-35h79v35M170 235h94M170 267h94M170 299h94M170 331h94M194 390v-54h44v54" fill="url(#archWash)" stroke="#66876b" strokeWidth="2" />
            <path d="M281 390V150h155v240M296 150v-28h125v28M291 185h135M291 222h135M291 259h135M291 296h135M291 333h135M321 390v-75q37-50 75 0v75" fill="url(#archWash)" stroke="#4e7057" strokeWidth="2.4" />
            <path d="M315 150v-36h87v36M337 114V83h44v31M344 83V64h30v19" fill="none" stroke="#4e7057" strokeWidth="2.2" />
            <path d="M456 390V245h78v145M466 245v-25h58v25M462 275h66M462 305h66M462 335h66M480 390v-42h28v42" fill="url(#archWash)" stroke="#66876b" strokeWidth="2" />
            <path d="M522 390V292h52v98M529 292v-20h38v20M526 319h44M526 346h44" fill="none" stroke="#66876b" strokeWidth="2" />
            <path d="M55 211c42-30 76-30 110 0M477 110c35-27 68-25 99 3M76 165l12-17 12 17M548 174l10-15 10 15" fill="none" stroke="#78947b" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M60 410c100 18 185 18 285 0s180-18 255 0" fill="none" stroke="#78947b" strokeWidth="1.2" />
          </svg>
        </div>
      </section>

      <nav className="grammar-contents" aria-label="Оглавление грамматики"><a href="#grammar-route"><span>01</span> Маршрут обучения</a><a href="#grammar-catalog"><span>02</span> Учебная программа</a><a href="#grammar-catalog"><span>03</span> Поиск и выбор темы</a></nav>

      <section className="grammar-route" id="grammar-route" aria-label="Маршрут обучения">
        <div className="grammar-route-intro">
          <span>ТВОЙ МАРШРУТ</span>
          <strong>От A1 до C2</strong>
        </div>
        <div className="grammar-route-steps">
          {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((level, index) => (
            <div className={`grammar-route-step route-step-${index + 1}`} key={level}>
              <span>{level}</span>
              <i />
            </div>
          ))}
        </div>
      </section>

      <section className="grammar-editorial-intro">
        <div className="grammar-editorial-copy"><span>GRAMMAR IS A SYSTEM</span><h2>Понимай логику.<br/><em>Строй уверенные фразы.</em></h2><p>Грамматика — не набор разрозненных правил. Это система, которая помогает точно выражать время, отношения между идеями и оттенки смысла.</p></div>
        <div className="grammar-editorial-notes"><article><span>01 / UNDERSTAND</span><strong>Разберись в принципе</strong><p>Пойми, почему конструкция работает именно так.</p></article><article><span>02 / RECOGNISE</span><strong>Узнавай в контексте</strong><p>Находи грамматические формы в живой речи и текстах.</p></article><article><span>03 / APPLY</span><strong>Используй самостоятельно</strong><p>Переноси правило в собственные предложения.</p></article></div>
      </section>
      <section className="grammar-focus-strip">
        <div><span>THE LEARNING CYCLE</span><h2>Learn · Practise · Master</h2></div>
        <p>Изучение → упражнения → обратная связь → повторение. Последовательность важнее механического заучивания.</p>
      </section>

      <section className="grammar-catalog" id="grammar-catalog">
        <div className="grammar-catalog-heading">
          <div>
            <h3>Учебная программа</h3>
            <p>Выбери уровень или найди нужную тему.</p>
          </div>

          <span className="grammar-count">
            {filteredTopics.length} тем
          </span>
        </div>

        <div className="grammar-controls">
          <input
            type="search"
            placeholder="Поиск грамматической темы..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Поиск грамматических тем"
          />

          <div className="grammar-levels">
            {levels.map((level) => (
              <button
                key={level}
                type="button"
                className={selectedLevel === level ? 'active' : ''}
                onClick={() => {
                  setSelectedLevel(level)
                  setExpandedTopic(null)
                }}
              >
                {level === 'ALL' ? 'Все уровни' : level}
                {level !== 'ALL' && (
                  <span className="grammar-filter-count">
                    {levelCounts[level] ?? 0}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <p className="grammar-status">
            Загружаем учебную программу...
          </p>
        )}

        {error && (
          <p className="grammar-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && filteredTopics.length === 0 && (
          <div className="grammar-empty">
            <h3>Темы не найдены</h3>
            <p>
              Попробуй изменить поисковый запрос или выбрать другой уровень.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setSelectedLevel('ALL')
              }}
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="grammar-grid">
            {filteredTopics.map((topic) => {
              const isExpanded = expandedTopic === topic.id

              return (
                <article
                  className={`grammar-card ${isExpanded ? 'expanded' : ''}`}
                  key={topic.id}
                >
                  <button
                    type="button"
                    className="grammar-card-trigger"
                    onClick={() => {
                      setExpandedTopic(
                        isExpanded ? null : topic.id
                      )
                    }}
                    aria-expanded={isExpanded}
                  >
                    <div className="grammar-card-top">
                      <span className="grammar-level-badge">
                        {topic.cefr_level ?? '—'}
                      </span>

                      <span className="grammar-card-arrow">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </div>

                    <h3>{topic.title}</h3>

                    {topic.summary && (
                      <p>{topic.summary}</p>
                    )}
                  </button>

                  {isExpanded && (
                    <div className="grammar-card-details">
                      {topic.structure && (
                        <div className="grammar-structure">
                          <span className="grammar-detail-label">
                            ГРАММАТИЧЕСКАЯ СТРУКТУРА
                          </span>
                          <p>{topic.structure}</p>
                        </div>
                      )}

                      <div className="grammar-theory-note">
                        <span className="grammar-detail-label">HOW TO MASTER THIS TOPIC</span>
                        <p>Сначала найди эту конструкцию в примере, затем объясни её своими словами. Попробуй составить собственное предложение и проверь, соответствует ли оно структуре.</p>
                      </div>
                      <div className="grammar-mini-practice">
                        <label htmlFor={`grammar-practice-${topic.id}`}>Твоё предложение на английском</label>
                        <textarea id={`grammar-practice-${topic.id}`} value={practiceDraft[topic.id] ?? ''} onChange={(event) => setPracticeDraft(current => ({ ...current, [topic.id]: event.target.value }))} placeholder="Write your own example..." rows={3} />
                        <button type="button" disabled={!practiceDraft[topic.id]?.trim()} onClick={() => setShowPracticeHint(showPracticeHint === topic.id ? null : topic.id)}>{showPracticeHint === topic.id ? 'Скрыть подсказку' : 'Проверить себя'}</button>
                        {showPracticeHint === topic.id && <p className="grammar-practice-hint">Проверь: использована ли нужная форма? Сохраняется ли порядок слов? Передаёт ли предложение именно тот смысл, который описан в правиле? Это учебная самопроверка, а не автоматическая оценка ответа.</p>}
                      </div>
                      <span className="grammar-detail-level">
                        {topic.cefr_level ? levelDescriptions[topic.cefr_level] : 'Уровень не указан'}
                      </span>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
