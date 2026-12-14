type HeaderProps = {
  user: string
  activePage: string
  onNavigate: (page: string) => void
  onOpenSettings: () => void
}

const navigation = [
  { id: 'dashboard', label: 'Главная' },
  { id: 'grammar', label: 'Грамматика' },
  { id: 'vocabulary', label: 'Словарь' },
  { id: 'practice', label: 'Практика' },
  { id: 'progress', label: 'Прогресс' },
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
    <svg viewBox="0 0 64 64" className="denkraum-mark" aria-hidden="true">
      <defs>
        <linearGradient id="denkraum-mark-gradient" x1="8" y1="5" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#b9cdb2" />
          <stop offset=".52" stopColor="#789b83" />
          <stop offset="1" stopColor="#416b5b" />
        </linearGradient>
        <linearGradient id="denkraum-mark-shine" x1="12" y1="8" x2="42" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#eef3e8" />
          <stop offset="1" stopColor="#a9c2ad" />
        </linearGradient>
      </defs>
      <path
        className="denkraum-mark-shell"
        d="M8 6H29C47 6 58 16.5 58 32S47 58 29 58H8V6Z"
        fill="url(#denkraum-mark-gradient)"
      />
      <path
        className="denkraum-mark-inner"
        d="M18 17H29C40.5 17 47 22 47 32S40.5 47 29 47H18V17Z"
        fill="#f8f7f0"
      />
      <path
        className="denkraum-mark-fold"
        d="M8 6H18V58H8V6Z"
        fill="url(#denkraum-mark-shine)"
        opacity=".9"
      />
      <path
        className="denkraum-mark-spark"
        d="M38 23.5L41.2 29.3L47 32L41.2 34.8L38 40.5L34.8 34.8L29 32L34.8 29.3L38 23.5Z"
        fill="#416b5b"
      />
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
