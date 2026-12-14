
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
          <span className="grammar-sticker sticker-top">ENGLISH · 101</span>
          <span className="grammar-sticker sticker-side">LEARN BY DOING</span>
          <svg viewBox="0 0 520 360">
            <circle cx="385" cy="92" r="61" fill="#ffcf66" />
            <path d="M25 300 Q120 245 225 282 T520 267 V360 H25Z" fill="#e5a15f" />
            <path d="M42 286 V171 H95 V286 M48 171 L68 143 L89 171 M51 195 H86 M51 220 H86 M51 245 H86" fill="#ec8269" stroke="#a9544c" strokeWidth="4" strokeLinejoin="round" />
            <path d="M112 286 V205 H162 V286 M118 205 L137 180 L156 205 M123 228 H151 M123 251 H151" fill="#f0c16d" stroke="#a87943" strokeWidth="4" />
            <path d="M181 286 V128 H239 V286 M174 128 H246 L232 105 H189Z M193 153 H227 M193 180 H227 M193 207 H227 M193 234 H227" fill="#83a987" stroke="#4d765e" strokeWidth="4" />
            <path d="M258 286 V185 H309 V286 M265 185 L284 160 L302 185 M270 208 H297 M270 233 H297" fill="#e98b67" stroke="#a95e4b" strokeWidth="4" />
            <path d="M329 286 V151 H380 V286 M336 151 L354 125 L373 151 M341 176 H367 M341 201 H367 M341 226 H367" fill="#e9b96a" stroke="#a87943" strokeWidth="4" />
            <path d="M30 289 H490" stroke="#795c49" strokeWidth="5" strokeLinecap="round" />
            <g transform="translate(93 218) rotate(-8)">
              <path d="M0 18 Q35 0 70 18 V92 Q35 74 0 92Z" fill="#ffe8bd" stroke="#9b7555" strokeWidth="3" />
              <path d="M70 18 Q105 0 140 18 V92 Q105 74 70 92Z" fill="#fff0cf" stroke="#9b7555" strokeWidth="3" />
              <path d="M70 18 V92" stroke="#9b7555" strokeWidth="3" />
              <path d="M15 34 Q37 25 55 34 M15 49 Q37 40 55 49 M85 34 Q107 25 125 34 M85 49 Q107 40 125 49" stroke="#c18c60" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g transform="translate(360 225) rotate(7)">
              <rect width="92" height="66" rx="9" fill="#426b58" stroke="#294d3b" strokeWidth="3" />
              <path d="M18 18 H73 M18 31 H64 M18 44 H70" stroke="#ffe8bd" strokeWidth="4" strokeLinecap="round" />
              <circle cx="74" cy="10" r="6" fill="#ffcf66" />
            </g>
            <path d="M275 78 l8 -18 8 18 18 8 -18 8 -8 18 -8 -18 -18 -8Z" fill="#ec8269" />
            <path d="M443 155 l5 -12 5 12 12 5 -12 5 -5 12 -5 -12 -12 -5Z" fill="#83a987" />
            <path d="M120 90 q12 -17 24 0 q12 -17 24 0" fill="none" stroke="#9a7653" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <span className="grammar-illustration-caption">A LITTLE EVERY DAY<br /><strong>A BIG DIFFERENCE</strong></span>
        </div>
      </section>

      <section className="grammar-route" aria-label="Маршрут обучения">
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

      <section className="grammar-catalog">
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

                      <span className="grammar-detail-level">
                        {topic.cefr_level
                          ? levelDescriptions[topic.cefr_level]
                          : 'Уровень не указан'}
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
