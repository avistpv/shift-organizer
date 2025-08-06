import { useState, useEffect } from 'react'

export type Theme = 'light' | 'dark' | 'system'

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Проверяем сохраненную настройку пользователя
    const savedTheme = localStorage.getItem('theme') as Theme
    return savedTheme || 'system'
  })

  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(() => {
    // Определяем системную тему
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  // Следим за изменениями системной темы
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Определяем актуальную тему
  const activeTheme = theme === 'system' ? systemTheme : theme

  // Применяем тему к документу
  useEffect(() => {
    const root = document.documentElement

    if (activeTheme === 'dark') {
      root.setAttribute('data-theme', 'dark')
    } else {
      root.setAttribute('data-theme', 'light')
    }
  }, [activeTheme])

  // Функция для изменения темы
  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  // Функция для переключения между light/dark (игнорируя system)
  const toggleTheme = () => {
    if (theme === 'system') {
      // Если сейчас system, переключаем на противоположность системной теме
      changeTheme(systemTheme === 'dark' ? 'light' : 'dark')
    } else {
      // Если уже установлена конкретная тема, переключаем на противоположную
      changeTheme(theme === 'dark' ? 'light' : 'dark')
    }
  }

  return {
    theme,
    activeTheme,
    systemTheme,
    changeTheme,
    toggleTheme,
  }
}
