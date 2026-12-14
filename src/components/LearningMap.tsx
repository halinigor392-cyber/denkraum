import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import "./LearningMap.css";

type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

type GrammarTopic = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  cefr_level: Level;
  sort_order: number;
};

const LEVELS: {
  id: Level;
  name: string;
  description: string;
  biome: string;
}[] = [
  {
    id: "A1",
    name: "Beginner",
    description: "Coastal Meadows",
    biome: "coast",
  },
  {
    id: "A2",
    name: "Elementary",
    description: "Wildwood",
    biome: "forest",
  },
  {
    id: "B1",
    name: "Intermediate",
    description: "Cosmic Frontier",
    biome: "cosmos",
  },
  {
    id: "B2",
    name: "Upper-Intermediate",
    description: "Tropical Shores",
    biome: "tropical",
  },
  {
    id: "C1",
    name: "Advanced",
    description: "Crystal Heights",
    biome: "ice",
  },
  {
    id: "C2",
    name: "Proficiency",
    description: "Volcanic Dominion",
    biome: "volcano",
  },
];

/*
 * Позиции островов по горизонтали.
 * Вертикальный интервал рассчитывается автоматически.
 * Это позволяет карте расти вместе с количеством тем.
 */
const POSITIONS = [
  24, 72, 76, 28,
  22, 73, 77, 27,
  23, 72, 76, 28,
  22, 73, 77, 27,
  24, 72, 76, 28,
];

const LEVEL_COLORS: Record<Level, string> = {
  A1: "#55bca5",
  A2: "#63a985",
  B1: "#8874d9",
  B2: "#d39a54",
  C1: "#73aee0",
  C2: "#d87953",
};

const getIslandPosition = (index: number) => ({
  x: POSITIONS[index % POSITIONS.length],
  y: 145 + index * 235,
});

export default function LearningMap() {
  const [topics, setTopics] = useState<GrammarTopic[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<Level>("A1");
  const [selectedTopic, setSelectedTopic] =
    useState<GrammarTopic | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadTopics() {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase.rpc("get_learning_map");

      if (!active) return;

      if (error) {
        console.error("Learning map error:", error);
        setError("Не удалось загрузить карту обучения.");
        setLoading(false);
        return;
      }

      const normalized = (data ?? []) as GrammarTopic[];

      setTopics(
        normalized.sort((a, b) => a.sort_order - b.sort_order)
      );

      setLoading(false);
    }

    loadTopics();

    return () => {
      active = false;
    };
  }, []);

  const currentLevel = LEVELS.find(
    (level) => level.id === selectedLevel
  )!;

  const levelTopics = useMemo(
    () =>
      topics
        .filter((topic) => topic.cefr_level === selectedLevel)
        .sort((a, b) => a.sort_order - b.sort_order),
    [topics, selectedLevel]
  );

  const totalTopics = topics.length;

  const mapHeight = Math.max(
    850,
    145 + Math.max(levelTopics.length, 1) * 235 + 220
  );

  const routePath = useMemo(() => {
    if (levelTopics.length < 2) return "";

    const points = levelTopics.map((_, index) => {
      const position = getIslandPosition(index);
      return {
        x: position.x * 10,
        y: position.y,
      };
    });

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 1; i < points.length; i++) {
      const previous = points[i - 1];
      const current = points[i];

      const middleY = (previous.y + current.y) / 2;

      path +=
        ` C ${previous.x} ${middleY},` +
        ` ${current.x} ${middleY},` +
        ` ${current.x} ${current.y}`;
    }

    return path;
  }, [levelTopics]);

  const biomeClass = `biome-${currentLevel.biome}`;

  return (
    <main className="denkraum-map">
      <header className="map-header">
        <div className="map-brand">
          <span className="brand-mark">D</span>
          <span>DENKRAUM</span>
          <span className="brand-divider">/</span>
          <span className="brand-section">ENGLISH</span>
        </div>

        <div className="header-content">
          <div>
            <p className="eyebrow">YOUR PERSONAL LEARNING SPACE</p>
            <h1>Your learning journey</h1>
            <p className="header-description">
              Explore English grammar step by step.
            </p>
          </div>

          <div className="progress-panel">
            <span className="progress-label">LEARNING PATH</span>
            <strong>{totalTopics || 0} / 120</strong>
            <span className="progress-caption">
              topics in your world
            </span>
          </div>
        </div>
      </header>

      <nav className="level-navigation" aria-label="CEFR levels">
        {LEVELS.map((level) => (
          <button
            key={level.id}
            type="button"
            className={`level-tab ${
              selectedLevel === level.id ? "active" : ""
            }`}
            onClick={() => {
              setSelectedLevel(level.id);
              setSelectedTopic(null);
            }}
            style={
              {
                "--level-color": LEVEL_COLORS[level.id],
              } as React.CSSProperties
            }
          >
            <span className="level-code">{level.id}</span>
            <span className="level-name">{level.name}</span>
          </button>
        ))}
      </nav>

      <section className="level-introduction">
        <div>
          <span className="level-kicker">
            {selectedLevel} LEVEL
          </span>
          <h2>{currentLevel.name}</h2>
          <p>{currentLevel.description}</p>
        </div>

        <div className="topic-counter">
          <strong>{levelTopics.length}</strong>
          <span>topics</span>
        </div>
      </section>

      {loading && (
        <div className="map-message">
          <span className="loading-orb" />
          Preparing your learning world...
        </div>
      )}

      {error && (
        <div className="map-message error-message">
          {error}
        </div>
      )}

      {!loading && !error && (
        <section
          className={`island-map ${biomeClass}`}
          style={{ height: `${mapHeight}px` }}
        >
          <div className="ocean-atmosphere" />

          <div className="ocean-light ocean-light-one" />
          <div className="ocean-light ocean-light-two" />
          <div className="ocean-light ocean-light-three" />

          <div className="map-cloud cloud-one" />
          <div className="map-cloud cloud-two" />
          <div className="map-cloud cloud-three" />

          <svg
            className="map-route"
            viewBox={`0 0 1000 ${mapHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="route-shadow"
              d={routePath}
              fill="none"
            />
            <path
              className="route-line"
              d={routePath}
              fill="none"
            />
          </svg>

          {levelTopics.map((topic, index) => {
            const position = getIslandPosition(index);
            const isSelected = selectedTopic?.id === topic.id;

            return (
              <article
                key={topic.id}
                className={`topic-node ${
                  isSelected ? "selected" : ""
                }`}
                style={{
                  left: `${position.x}%`,
                  top: `${position.y}px`,
                  "--level-color": LEVEL_COLORS[selectedLevel],
                } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="topic-button"
                  onClick={() =>
                    setSelectedTopic(
                      isSelected ? null : topic
                    )
                  }
                  aria-label={`Open topic ${topic.title}`}
                >
                  <div
                    className={`island-art island-${currentLevel.biome}`}
                  >
                    <span className="island-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="island-marker">
                      <span />
                    </span>
                  </div>

                  <div className="topic-label">
                    <span className="topic-index">
                      TOPIC {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong>{topic.title}</strong>
                  </div>
                </button>
              </article>
            );
          })}

          {levelTopics.length === 0 && (
            <div className="empty-map">
              <div className="empty-symbol">✦</div>
              <h3>This world is still being prepared.</h3>
              <p>New grammar topics will appear here.</p>
            </div>
          )}

          <div className="map-bottom-note">
            <span className="note-dot" />
            YOUR JOURNEY CONTINUES
          </div>
        </section>
      )}

      {selectedTopic && (
        <div
          className="topic-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedTopic(null);
            }
          }}
        >
          <section
            className="topic-detail"
            role="dialog"
            aria-modal="true"
            aria-labelledby="topic-detail-title"
          >
            <button
              className="detail-close"
              type="button"
              onClick={() => setSelectedTopic(null)}
              aria-label="Close"
            >
              ×
            </button>

            <span className="detail-kicker">
              {selectedLevel} · GRAMMAR TOPIC
            </span>

            <h2 id="topic-detail-title">
              {selectedTopic.title}
            </h2>

            <p>
              {selectedTopic.summary ||
                "Explore this grammar topic and strengthen your English."}
            </p>

            <div className="detail-footer">
              <span>DENKRAUM LEARNING PATH</span>
              <span>{selectedTopic.slug}</span>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}