import { useAuth } from '../../../hooks'
import { Navigate } from 'react-router'
import Login from './login'

function LoginWrapper({ onLoginSuccess }: { onLoginSuccess: () => void }) {
  const { isAuthenticated, loading } = useAuth()

  // Показываем загрузку, пока проверяется статус аутентификации
  if (loading) {
    return (
      <div className="loading-container">
        <h2>Загрузка...</h2>
      </div>
    )
  }

  // Если пользователь уже авторизован, перенаправляем на schedule
  if (isAuthenticated) {
    return <Navigate to="/schedule" replace />
  }

  // Иначе показываем форму логина
  return <Login onLoginSuccess={onLoginSuccess} />
}

export default LoginWrapper
