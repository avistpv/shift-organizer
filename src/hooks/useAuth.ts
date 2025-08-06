import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'

export interface User {
  id: number
  username: string
  first_name: string
  last_name: string
  company: number
  email: string
  phone_number: string
}

import { isLoggedIn, loggingIn, loggingOut } from '../shared'

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const navigate = useNavigate()

  // Проверка аутентификации при загрузке приложения
  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      setLoading(true)

      // Проверяем наличие необходимых куков
      const cookies = document.cookie
      const hasCSRFToken = cookies.includes('csrftoken=')

      if (!hasCSRFToken) {
        setIsAuthenticated(false)
        setUser(null)
        setLoading(false)
        return
      }

      const response = await isLoggedIn()
      console.log('Проверка аутентификации:', response)

      if (response) {
        setIsAuthenticated(true)
      } else {
        setIsAuthenticated(false)
        setUser(null)
      }
    } catch (error) {
      console.error('Ошибка проверки аутентификации:', error)
      setIsAuthenticated(false)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (formData: {
    username: string
    password: string
    companyId: string
    rememberMe?: boolean
  }) => {
    try {
      setLoading(true)

      console.log('Попытка авторизации с данными:', formData)

      const response = await loggingIn(formData)

      if (response.success) {
        setIsAuthenticated(true)
        // setUser(data.user)
        return { success: true, data: response }
      } else {
        return { success: false, error: 'Ошибка сервера' }
      }
    } catch (error) {
      console.error('Ошибка при авторизации:', error)
      return { success: false, error: 'Ошибка подключения к серверу' }
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    console.log('Выполняется выход из системы')
    await loggingOut()
    setIsAuthenticated(false)
    setUser(null)
    // document.cookie.split(';').forEach((cookie) => {
    //   const eqPos = cookie.indexOf('=')
    //   const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
    //   document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'
    // })
    navigate('/login', { replace: true })
    console.log('Пользователь успешно вышел из системы')
  }

  return {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
    checkAuthStatus,
  }
}
