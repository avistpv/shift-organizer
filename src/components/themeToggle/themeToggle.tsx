import sx from './themeToggle.module.scss'
import { useTheme } from '../../hooks/useTheme'

const ThemeToggle: React.FC = () => {
  const { theme, activeTheme, changeTheme } = useTheme()

  const getThemeIcon = () => {
    switch (activeTheme) {
      case 'dark':
        return '🌙'
      case 'light':
        return '☀️'
      default:
        return '🌙'
    }
  }

  const getThemeLabel = () => {
    switch (theme) {
      case 'system':
        return `Системная (${activeTheme === 'dark' ? 'темная' : 'светлая'})`
      case 'dark':
        return 'Темная'
      case 'light':
        return 'Светлая'
      default:
        return 'Тема'
    }
  }

  const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = event.target.value as 'light' | 'dark' | 'system'
    changeTheme(newTheme)
  }

  return (
    <div className={sx.themeSelector}>
      <label htmlFor="theme-select" className={sx.themeLabel}>
        <span className={sx.themeIcon}>{getThemeIcon()}</span>
        <span className={sx.themeText}>Тема</span>
      </label>
      <select
        id="theme-select"
        value={theme}
        onChange={handleThemeChange}
        className="theme-select"
        title={getThemeLabel()}
      >
        <option value="system">Системная</option>
        <option value="light">Светлая</option>
        <option value="dark">Темная</option>
      </select>
    </div>
  )
}

export default ThemeToggle
