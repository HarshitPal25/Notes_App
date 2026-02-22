import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

type User = {
  email: string
  password: string
}

type Note = {
  id: string
  title: string
  content: string
  createdAt: string
}

const STORAGE_KEYS = {
  users: 'nn_users',
  currentUser: 'nn_current_user',
  notes: 'nn_notes',
}

function getStoredUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.users)
    return raw ? (JSON.parse(raw) as User[]) : []
  } catch {
    return []
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
}

export function getStoredNotes(email: string): Note[] {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEYS.notes}_${email}`)
    return raw ? (JSON.parse(raw) as Note[]) : []
  } catch {
    return []
  }
}

export function saveNotes(email: string, notes: Note[]) {
  localStorage.setItem(`${STORAGE_KEYS.notes}_${email}`, JSON.stringify(notes))
}

function getStoredCurrentUser(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.currentUser)
  } catch {
    return null
  }
}

function saveCurrentUser(email: string | null) {
  if (email) {
    localStorage.setItem(STORAGE_KEYS.currentUser, email)
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentUser)
  }
}

type AuthContextValue = {
  currentUserEmail: string | null
  login: (email: string, password: string) => { success: boolean; error?: string }
  signup: (email: string, password: string, confirmPassword: string) => { success: boolean; error?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => getStoredCurrentUser())

  const login = useCallback((email: string, password: string) => {
    const users = getStoredUsers()
    const normalizedEmail = email.trim().toLowerCase()
    const existing = users.find((u) => u.email === normalizedEmail && u.password === password)

    if (!existing) {
      return { success: false, error: 'Invalid email or password.' }
    }

    saveCurrentUser(normalizedEmail)
    setCurrentUserEmail(normalizedEmail)
    return { success: true }
  }, [])

  const signup = useCallback((email: string, password: string, confirmPassword: string) => {
    if (password !== confirmPassword) {
      return { success: false, error: 'Passwords do not match.' }
    }

    const users = getStoredUsers()
    const existing = users.find((u) => u.email === email.trim().toLowerCase())
    if (existing) {
      return { success: false, error: 'An account with this email already exists. Try logging in instead.' }
    }

    const normalizedEmail = email.trim().toLowerCase()
    const newUsers = [...users, { email: normalizedEmail, password }]
    saveUsers(newUsers)
    saveCurrentUser(normalizedEmail)
    setCurrentUserEmail(normalizedEmail)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    saveCurrentUser(null)
    setCurrentUserEmail(null)
  }, [])

  return (
    <AuthContext.Provider value={{ currentUserEmail, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
