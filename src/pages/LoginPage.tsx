import { useState } from 'react'
import { useNavigate, Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const result = login(email, password)
    if (result.success) {
      navigate('/notes')
    } else {
      setError(result.error ?? 'Login failed.')
    }
  }

  return (
    <div className="app-shell">
      <div className="auth-card">
        <header className="auth-header">
          <h1 style={{ fontFamily: 'cursive', textAlign: 'center', fontSize: '2.5rem' }} >NoteNest</h1>
          <p style={{ fontFamily: 'serif', fontSize: '1.2rem' }}>Log in to access your notes.</p>
        </header>

        <nav className="auth-toggle">
          <NavLink to="/login" className={({ isActive }) => `auth-tab ${isActive ? 'active' : ''}`}>
            Log in
          </NavLink>
          <NavLink to="/signup" className={({ isActive }) => `auth-tab ${isActive ? 'active' : ''}`}>
            Sign up
          </NavLink>
        </nav>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field"><b>
            <span>Email</span></b>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label className="field">
            <b>
            <span>Password</span></b>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
            />
          </label>

          {error && <div className="error-banner">{error}</div>}

          <button type="submit" className="primary-button">
            Log in
          </button>

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
