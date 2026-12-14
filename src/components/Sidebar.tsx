
type SidebarProps = {
  activePage: string
  onNavigate: (page: string) => void
}

type NavigationItem = {
  id: string
  label: string
  icon: string
}

type NavigationGroup = {
  section: string
  items: NavigationItem[]
}

const navigation: NavigationGroup[] = [
  {
    section: 'ОБУЧЕНИЕ',
    items: [
      { id: 'dashboard', label: 'Главная', icon: '⌂' },
      { id: 'grammar', label: 'Грамматика', icon: 'Aa' },
      { id: 'vocabulary', label: 'Словарь', icon: '文' },
      { id: 'practice', label: 'Практика', icon: '✎' },
    ],
  },
  {
    section: 'АНАЛИТИКА',
    items: [
      { id: 'progress', label: 'Мой прогресс', icon: '↗' },
    ],
  },
]

export default function Sidebar({
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      {/* BRAND */}

      <div className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true">
          D
        </div>

        <div className="sidebar-brand-copy">
          <div className="brand-name">
            DENKRAUM
          </div>

          <div className="brand-caption">
            LANGUAGE PLATFORM
          </div>
        </div>
      </div>

      {/* NAVIGATION */}

      <nav
        className="sidebar-navigation"
        aria-label="Основная навигация"
      >
        {navigation.map((group) => (
          <div
            className="navigation-group"
            key={group.section}
          >
            <div className="navigation-heading">
              {group.section}
            </div>

            {group.items.map((item) => {
              const isActive = activePage === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`navigation-item ${
                    isActive ? 'active' : ''
                  }`}
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span
                    className="navigation-icon"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>

                  <span className="navigation-label">
                    {item.label}
                  </span>

                  {isActive && (
                    <span
                      className="navigation-active-indicator"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {/* FOOTER */}

      <div className="sidebar-bottom">
        <div className="sidebar-version">
          <span className="sidebar-version-dot" />
          DENKRAUM · 1.0
        </div>
      </div>
    </aside>
  )
}
