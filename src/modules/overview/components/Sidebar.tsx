import { NavLink } from 'react-router-dom'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const links = [
  { to: '/', label: 'Overview', icon: '⌂' },
  { to: '/dashboards', label: 'Dashboards', icon: '▦' },
  { to: '/ai-chat', label: 'AI Chat', icon: '✉' },
  { to: '/assets', label: 'Assets & Tags', icon: '⚑' },
  { to: '/etl-health', label: 'ETL Health', icon: '∿' },
  { to: '/settings', label: 'Users & Settings', icon: '☺' },
]

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <div className="sidebar__brand">
          {!collapsed && (
            <>
              <span className="sidebar__logo" />
              <span className="sidebar__name">SignaLens</span>
            </>
          )}
          <button className="btn sidebar__toggle" onClick={onToggle} aria-label="Toggle sidebar">
            {collapsed ? '»' : '«'}
          </button>
        </div>

        <nav className="sidebar__nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              title={link.label}
              className={({ isActive }) =>
                isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
              }
            >
              <span aria-hidden="true">{link.icon}</span>
              {!collapsed && link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <button className="sidebar__signout" title="Sign out">
        <span aria-hidden="true">↩</span> {!collapsed && 'Sign out'}
      </button>
    </aside>
  )
}