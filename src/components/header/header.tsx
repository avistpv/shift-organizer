import sx from './header.module.scss'
import { useAuth } from '../../hooks/useAuth'
import { ThemeToggle } from '..'
import { Link, useLocation } from 'react-router'

const Header: React.FC = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  return (
    <header className={sx.appHeader}>
      <div>
        <h1>Система управления сменами</h1>
        {user && (
          <p>
            Добро пожаловать, {user.first_name} {user.last_name}!
          </p>
        )}
        <nav className={sx.navigation}>
          <Link
            to="/schedule"
            className={`${sx.navLink} ${
              location.pathname === '/schedule' ? sx.active : ''
            }`}
          >
            Расписание
          </Link>
          <Link
            to="/availability"
            className={`${sx.navLink} ${
              location.pathname === '/availability' ? sx.active : ''
            }`}
          >
            Мои пожелания
          </Link>
        </nav>
      </div>
      <div className={sx.controls}>
        <ThemeToggle />
        <button onClick={logout} className="logout-button">
          Выйти
        </button>
      </div>
    </header>
  )
}

export default Header
