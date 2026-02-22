import { useState } from 'react'
import { useNavigate, Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  evaluatePasswordStrength,
  getStrengthLabel,
  getStrengthClass,
  getPasswordCriteria,
} from '../utils/passwordStrength'

export function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [passwordFocused, setPasswordFocused] = useState(false)

  const strength = evaluatePasswordStrength(password)
  const criteria = getPasswordCriteria(password)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (strength !== 'strong') {
      setError('Please choose a stronger password before signing up.')
      return
    }

    const result = signup(email, password, confirmPassword)
    if (result.success) {
      navigate('/notes')
    } else {
      setError(result.error ?? 'Signup failed.')
    }
  }

  return (
    <div className="app-shell">
      <div className="auth-card">
        <header className="auth-header">
          <h1 style={{ fontFamily: 'cursive', textAlign: 'center', fontSize: '2.5rem' }}>NoteNest</h1>
          <p style={{ fontFamily: 'serif', fontSize: '1.2rem' }}>Create an account to start taking notes.</p>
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
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label className="field password-field">
            <span>
              Password{' '}
              <span className="hint">(we recommend a strong one)</span>
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              placeholder="At least 12 characters"
            />
            {passwordFocused && (
              <div className={`password-popup ${getStrengthClass(strength)}`}>
                <div className="strength-bar">
                  <span data-level={strength} />
                </div>
                <p className="strength-label">{getStrengthLabel(strength)}</p>
                <ul className="password-criteria" role="list">
                  {criteria.map((item) => (
                    <li key={item.id} className={item.met ? 'met' : ''}>
                      <span
                        className={`criteria-checkbox ${item.met ? 'checked' : ''}`}
                        aria-hidden
                      >
                        {item.met ? '✓' : ''}
                      </span>
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </label>

          <label className="field">
            <span>Confirm password</span>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
            />
          </label>

          {error && <div className="error-banner">{error}</div>}

          <button
            type="submit"
            className="primary-button"
            disabled={strength !== 'strong'}
          >
            Create account
          </button>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
