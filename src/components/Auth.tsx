
import { useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'

function getAuthError(error: unknown): string {
  const message = error instanceof Error
    ? error.message.toLowerCase()
    : ''

  if (message.includes('invalid login credentials')) {
    return 'Неверная электронная почта или пароль.'
  }

  if (message.includes('user already registered')) {
    return 'Аккаунт с такой электронной почтой уже существует.'
  }

  if (message.includes('email not confirmed')) {
    return 'Подтверди свою электронную почту перед входом.'
  }

  if (
    message.includes('password should be at least') ||
    message.includes('weak_password')
  ) {
    return 'Пароль слишком простой. Используй более надёжный пароль.'
  }

  if (message.includes('invalid email')) {
    return 'Проверь правильность адреса электронной почты.'
  }

  if (
    message.includes('rate limit') ||
    message.includes('too many requests')
  ) {
    return 'Слишком много попыток. Попробуй немного позже.'
  }

  if (
    message.includes('failed to fetch') ||
    message.includes('networkerror') ||
    message.includes('network request failed') ||
    message.includes('fetch failed')
  ) {
    return 'Не удалось подключиться к серверу авторизации. Проверь интернет или VPN и попробуй ещё раз.'
  }

  if (message.includes('redirect_uri_mismatch')) {
    return 'Адрес перенаправления Google не совпадает с настройками OAuth.'
  }

  if (message.includes('provider is not enabled')) {
    return 'Авторизация через Google пока не включена в Supabase.'
  }

  return 'Не удалось выполнить операцию. Попробуй ещё раз.'
}

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')
  const [loading, setLoading] = useState(false)

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (loading) return

    setLoading(true)
    setMessage('')

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        })

        if (error) throw error

        setMessageType('success')

        setMessage(
          data.session
            ? 'Аккаунт успешно создан. Добро пожаловать в DENKRAUM!'
            : 'Регистрация выполнена. Проверь почту и подтверди адрес.'
        )

        setPassword('')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })

        if (error) throw error
      }
    } catch (error) {
      setMessageType('error')
      setMessage(getAuthError(error))
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleAuth() {
    if (loading) return

    setLoading(true)
    setMessage('')

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}`,
        },
      })

      if (error) throw error
    } catch (error) {
      setMessageType('error')
      setMessage(getAuthError(error))
      setLoading(false)
    }
  }

  function switchMode(mode: boolean) {
    setIsSignUp(mode)
    setMessage('')
    setPassword('')
    setShowPassword(false)
  }

  return (
    <main className="auth-page">

      {/* BRAND */}

      <header className="auth-topbar">
        <a href="/" className="auth-brand" aria-label="DENKRAUM">
          <span className="auth-brand-mark">D</span>
          <span className="auth-brand-name">DENKRAUM</span>
        </a>

        <span className="auth-topbar-caption">
          ENGLISH LEARNING ENVIRONMENT
        </span>
      </header>

      {/* AUTH LAYOUT */}

      <div className="auth-layout">

        {/* INTRODUCTION */}

        <section className="auth-intro">

          <span className="auth-eyebrow">
            A BETTER WAY TO LEARN
          </span>

          <h1>
            Language learning,
            <br />
            <span>with purpose.</span>
          </h1>

          <p className="auth-intro-description">
            Создай собственный образовательный маршрут.
            Изучай английский системно, развивай навыки
            и отслеживай свой прогресс.
          </p>

          <div className="auth-visual">
            <div className="auth-visual-orbit auth-orbit-one" />
            <div className="auth-visual-orbit auth-orbit-two" />

            <div className="auth-visual-center">
              <span>D</span>
            </div>

            <div className="auth-visual-label auth-label-top">
              LEARN
            </div>

            <div className="auth-visual-label auth-label-bottom">
              DEVELOP
            </div>

            <div className="auth-visual-label auth-label-left">
              PRACTICE
            </div>

            <div className="auth-visual-label auth-label-right">
              PROGRESS
            </div>
          </div>

          <div className="auth-intro-footer">
            <span>01 — LEARN</span>
            <span>02 — PRACTICE</span>
            <span>03 — ADVANCE</span>
          </div>

        </section>

        {/* AUTH CARD */}

        <section className="auth-card">

          <div className="auth-card-heading">

            <span className="auth-eyebrow">
              YOUR PERSONAL SPACE
            </span>

            <h2>
              {isSignUp ? 'Создать аккаунт' : 'С возвращением'}
            </h2>

            <p>
              {isSignUp
                ? 'Начни свой образовательный путь вместе с DENKRAUM.'
                : 'Войди в аккаунт, чтобы продолжить обучение.'}
            </p>

          </div>

          {/* AUTH MODES */}

          <div className="auth-tabs">

            <button
              type="button"
              className={!isSignUp ? 'active' : ''}
              onClick={() => switchMode(false)}
              aria-pressed={!isSignUp}
              disabled={loading}
            >
              Вход
            </button>

            <button
              type="button"
              className={isSignUp ? 'active' : ''}
              onClick={() => switchMode(true)}
              aria-pressed={isSignUp}
              disabled={loading}
            >
              Регистрация
            </button>

          </div>

          {/* GOOGLE AUTH */}

          <button
            type="button"
            className="auth-google"
            onClick={() => void handleGoogleAuth()}
            disabled={loading}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.7 6.1-14.8z"
              />
              <path
                fill="#34A853"
                d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.2 39.6 16 44 24 44z"
              />
              <path
                fill="#FBBC05"
                d="M12.6 27.8a12 12 0 0 1 0-7.6V15H5.8a20 20 0 0 0 0 18z"
              />
              <path
                fill="#EA4335"
                d="M24 11.8c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.8 29.5 4 24 4 16 4 9.2 8.4 5.8 15l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4z"
              />
            </svg>

            <span>
              {loading ? 'Подождите...' : 'Продолжить с Google'}
            </span>
          </button>

          <div className="auth-divider">
            <span>ИЛИ С ПОМОЩЬЮ EMAIL</span>
          </div>

          {/* EMAIL AUTH */}

          <form
            className="auth-form"
            onSubmit={(event) => void handleAuth(event)}
          >

            <div className="auth-field">

              <label htmlFor="auth-email">
                Электронная почта
              </label>

              <div className="auth-input-wrapper">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>

                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  disabled={loading}
                />

              </div>
            </div>

            <div className="auth-field">

              <label htmlFor="auth-password">
                Пароль
              </label>

              <div className="auth-input-wrapper">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>

                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Не менее 6 символов"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  minLength={6}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                  aria-pressed={showPassword}
                  disabled={loading}
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                      <path d="M9.9 5.2A11 11 0 0 1 12 5c5.5 0 9 7 9 7a13 13 0 0 1-3 3.8" />
                      <path d="M6.2 6.2C4.2 7.5 3 12 3 12s3.5 7 9 7c1.1 0 2.1-.2 3-.6" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>

              </div>
            </div>

            {/* FEEDBACK */}

            {message && (
              <div
                className={`auth-message ${messageType}`}
                role={messageType === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {message}
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading || !email.trim() || !password}
            >
              <span>
                {loading
                  ? 'Подождите...'
                  : isSignUp
                    ? 'Создать аккаунт'
                    : 'Войти в аккаунт'}
              </span>

              {!loading && (
                <span aria-hidden="true">↗</span>
              )}
            </button>

          </form>

          {/* MODE SWITCH */}

          <div className="auth-switch">

            {isSignUp
              ? 'Уже зарегистрирован?'
              : 'Впервые в DENKRAUM?'}

            <button
              type="button"
              onClick={() => switchMode(!isSignUp)}
              disabled={loading}
            >
              {isSignUp ? 'Войти' : 'Создать аккаунт'}
            </button>

          </div>

          <div className="auth-card-footer">
            SECURE AUTHENTICATION · POWERED BY SUPABASE
          </div>

        </section>

      </div>

      {/* FOOTER */}

      <footer className="auth-footer">
        <span>© 2026 DENKRAUM</span>
        <span>LEARN WITH PURPOSE.</span>
      </footer>

    </main>
  )
}
