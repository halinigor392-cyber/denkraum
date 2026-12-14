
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
      <section className="grammar-heading">
        <span className="grammar-eyebrow">
          LEARNING / ENGLISH
        </span>

        <h2>Грамматика</h2>

        <p>
          Последовательная программа изучения английской грамматики
          от начального до продвинутого уровня.
        </p>

        <div className="grammar-overview">
          <div className="grammar-overview-item">
            <span className="grammar-overview-value">
              {topics.length}
            </span>
            <span className="grammar-overview-label">
              Всего тем
            </span>
          </div>

          <div className="grammar-overview-item">
            <span className="grammar-overview-value">6</span>
            <span className="grammar-overview-label">
              Уровней CEFR
            </span>
          </div>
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
