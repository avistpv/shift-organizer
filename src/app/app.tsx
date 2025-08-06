import './app.scss'
import Schedule from '../pages/schedule'
import { LoginWrapper, Availability } from '../pages'
import { Header } from '../components'
import { useAuth } from '../hooks/useAuth'
import { Route, Routes, Navigate } from 'react-router'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Загрузка...</h2>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: window.location.pathname }}
      />
    )
  }

  return <>{children}</>
}

function App() {
  const { isAuthenticated, loading, checkAuthStatus } = useAuth()

  console.log(
    'App component rendered. isAuthenticated:',
    isAuthenticated,
    'loading:',
    loading
  )

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<div>Main</div>} />
        <Route
          path="/schedule"
          element={
            <ProtectedRoute>
              <Header />
              <main className="main">
                <Schedule />
              </main>
            </ProtectedRoute>
          }
        />
        <Route
          path="/availability"
          element={
            <ProtectedRoute>
              <Header />
              <main className="main">
                <Availability
                  onSave={(preferences) => {
                    console.log('Сохранены пожелания по графику:', preferences)
                    // Здесь можно добавить API вызов для сохранения предпочтений
                  }}
                />
              </main>
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={<LoginWrapper onLoginSuccess={checkAuthStatus} />}
        />
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </div>
  )
}

export default App
