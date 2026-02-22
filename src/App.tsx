import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { NotesPage } from './pages/NotesPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUserEmail } = useAuth()
  if (!currentUserEmail) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

function AuthRedirect({ children }: { children: React.ReactNode }) {
  const { currentUserEmail } = useAuth()
  if (currentUserEmail) {
    return <Navigate to="/notes" replace />
  }
  return <>{children}</>
}

function IndexRedirect() {
  const { currentUserEmail } = useAuth()
  return <Navigate to={currentUserEmail ? '/notes' : '/login'} replace />
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexRedirect />} />
      <Route
        path="/login"
        element={
          <AuthRedirect>
            <LoginPage />
          </AuthRedirect>
        }
      />
      <Route
        path="/signup"
        element={
          <AuthRedirect>
            <SignupPage />
          </AuthRedirect>
        }
      />
      <Route
        path="/notes"
        element={
          <ProtectedRoute>
            <NotesPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
