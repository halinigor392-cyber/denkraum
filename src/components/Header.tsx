
type HeaderProps = {
  user: string
  activePage: string
  onNavigate: (page: string) => void
  onOpenSettings: () => void
}

const navigation = [
  { id: 'dashboard', label: 'Главная', number: '01' },
  { id: 'grammar', label: 'Грамматика', number: '02' },
  { id: 'vocabulary', label: 'Словарь', number: '03' },
  { id: 'practice', label: 'Практика', number: '04' },
  { id: 'progress', label: 'Прогресс', number: '05' },
]

function formatUsername(email: string) {
  const localPart = email.split('@')[0]?.trim()
  if (!localPart) return 'Ученик'

  return localPart
    .replace(/[._-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function DenkraumMark() {
  return (
    <svg viewBox="0 0 52 52" className="denkraum-mark" aria-hidden="true">
      <path
        d="M8 5H27C39 5 47 13 47 26S39 47 27 47H8V5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M17 14H26C34 14 39 19 39 26S34 38 26 38H17V14Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M26 14V38" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function Header({
  user,
  activePage,
  onNavigate,
  onOpenSettings,
}: HeaderProps) {
  const username = formatUsername(user)
  const initial = username.charAt(0).toUpperCase()

  return (
    <header className="denkraum-header">
      <button
        className="header-brand"
        onClick={() => onNavigate('dashboard')}
        type="button"
        aria-label="DENKRAUM — главная"
      >
        <DenkraumMark />
        <span className="header-brand-copy">
          <strong className="header-brand-name">DENKRAUM</strong>
          <small>THE ART OF LEARNING</small>
        </span>
      </button>

      <nav className="header-navigation" aria-label="Основная навигация">
        {navigation.map((item) => {
          const isActive = activePage === item.id

          return (
            <button
              key={item.id}
              type="button"
              className={`header-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="header-nav-number">{item.number}</span>
              <span className="header-nav-label">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="header-user">
        <button
          type="button"
          className="header-settings-button"
          onClick={onOpenSettings}
          aria-label="Настройки"
          title="Настройки"
        >
          <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.75.52l-.05.07h-3.4l-.03-.08a1.7 1.7 0 0 0-1.4-1.17l-.09-.01-1.7-2.94.06-.07a1.7 1.7 0 0 0 .34-1.87l-.04-.08-1.7-2.94.08-.04a1.7 1.7 0 0 0 1.4-1.17l.03-.08h3.4l.05.07a1.7 1.7 0 0 0 1.75.52l.08-.02 1.7 2.94-.06.06A1.7 1.7 0 0 0 19.4 15Z" />
          </svg>
        </button>

        <div className="header-profile-copy">
          <span className="header-profile-name">{username}</span>
          <span className="header-profile-role">LEARNER</span>
        </div>

        <div className="header-profile-avatar" aria-label={username}>
          {initial}
        </div>
      </div>
    </header>
  )
}
