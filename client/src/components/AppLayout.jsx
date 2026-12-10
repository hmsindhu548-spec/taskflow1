import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import useAuth from '../context/useAuth.js'

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: 'grid' },
  { to: '/tasks', label: 'My tasks', icon: 'checklist' },
  { to: '/profile', label: 'Profile', icon: 'user' },
]

const pageTitles = {
  '/dashboard': 'Workspace overview',
  '/tasks': 'Your personal task list',
  '/tasks/new': 'Create a task',
  '/profile': 'Your account',
}

function AppLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const initials = user?.name?.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'U'
  const pageTitle = pathname.includes('/edit')
    ? 'Update your task'
    : pageTitles[pathname] || 'TaskFlow workspace'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/dashboard" aria-label="TaskFlow dashboard">
          <span className="brand-mark"><Icon name="checklist" /></span>
          <span>TaskFlow</span>
        </Link>
        <p className="sidebar-caption">Workspace</p>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              key={item.to}
              to={item.to}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-link" type="button" onClick={() => { logout(); navigate('/') }}>
            <Icon name="logout" />
            <span>Sign out</span>
          </button>
          <div className="sidebar-user">
            <div className="avatar" aria-hidden="true">{initials}</div>
            <div className="user-copy">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <span className="topbar-title">{pageTitle}</span>
          <div className="topbar-actions">
            <button className="icon-button" type="button" aria-label="Notifications (demo)">
              <Icon name="bell" />
            </button>
            <NavLink className="avatar" to="/profile" aria-label="Open profile">{initials}</NavLink>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
