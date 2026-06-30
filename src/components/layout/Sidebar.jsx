import { NavLink } from 'react-router-dom';
import {
  FiGrid, FiUser, FiPlusCircle, FiList, FiMessageSquare,
  FiBell, FiBookmark, FiSettings, FiShield
} from 'react-icons/fi';

const links = [
  { to: '/dashboard', label: 'Overview', icon: FiGrid, end: true },
  { to: '/profile', label: 'My Profile', icon: FiUser },
  { to: '/create-request', label: 'Create Request', icon: FiPlusCircle },
  { to: '/my-requests', label: 'My Requests', icon: FiList },
  { to: '/messages', label: 'Messages', icon: FiMessageSquare },
  { to: '/notifications', label: 'Notifications', icon: FiBell },
  { to: '/saved', label: 'Saved Items', icon: FiBookmark },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

export default function Sidebar() {
  return (
    <aside
      className="hidden lg:block w-64 shrink-0 border-r min-h-[calc(100vh-64px)] sticky top-16 py-8 px-4"
      style={{ borderColor: 'var(--border)' }}
    >
      <nav className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? '' : 'hover:bg-[var(--bg-tertiary)]'
              }`
            }
            style={({ isActive }) => ({
              background: isActive ? 'var(--brand-light)' : 'transparent',
              color: isActive ? 'var(--brand)' : 'var(--text-secondary)',
            })}
          >
            <link.icon size={17} />
            {link.label}
          </NavLink>
        ))}
        <div className="pt-4 mt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <NavLink
            to="/admin"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors hover:bg-[var(--bg-tertiary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <FiShield size={17} />
            Admin Dashboard
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}
