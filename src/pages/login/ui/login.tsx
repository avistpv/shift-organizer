import sx from './login.module.scss'
import { useState } from 'react'
import { useAuth } from '../../../hooks/useAuth'
import { useNavigate } from 'react-router'

interface LoginProps {
  onLoginSuccess?: () => void
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const navigate = useNavigate()
  const { login, loading, isAuthenticated } = useAuth()
  const [error, setError] = useState<string>('')
  const [formData, setFormData] = useState({
    companyId: '',
    username: '',
    password: '',
  })

  // Проверяем, если пользователь уже авторизован, перенаправляем на главную страницу
  if (isAuthenticated) {
    navigate('/schedule', { replace: true })
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const result = await login(formData)
      if (result.success) {
        console.log('Успешная авторизация:', result.data)
        onLoginSuccess?.()
      } else {
        setError(result.error || 'Ошибка авторизации')
      }
    } catch (err) {
      setError('Произошла ошибка при входе')
      console.error('Login error:', err)
    }
  }

  return (
    <div className={sx.loginContainer}>
      <form onSubmit={handleSubmit} className={sx.loginForm}>
        <h2>Вход в систему</h2>

        {error && (
          <div
            className={sx.errorMessage}
            style={{ color: 'red', marginBottom: '1rem' }}
          >
            {error}
          </div>
        )}

        <div className={sx.formGroup}>
          <label htmlFor="companyId">ID компании</label>
          <input
            type="text"
            id="companyId"
            name="companyId"
            value={formData.companyId}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className={sx.formGroup}>
          <label htmlFor="username">Логин пользователя</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <div className={sx.formGroup}>
          <label htmlFor="password">Пароль</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </div>

        <button type="submit" className={sx.loginButton} disabled={loading}>
          {loading ? 'Вход...' : 'Войти'}
        </button>
      </form>
    </div>
  )
}

export default Login
