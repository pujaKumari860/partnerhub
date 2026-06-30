import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBell, FiCheck, FiUserPlus, FiMessageCircle, FiStar, FiBookmark, FiSettings as FiSys } from 'react-icons/fi';
import { Tabs } from '../components/ui/Primitives';
import EmptyState from '../components/ui/EmptyState';
import { notifications as initialNotifications } from '../data/messages';

const iconMap = {
  application: FiUserPlus,
  message: FiMessageCircle,
  review: FiStar,
  save: FiBookmark,
  system: FiSys,
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [tab, setTab] = useState('all');

  const filtered = tab === 'all' ? notifications : notifications.filter((n) => (tab === 'unread' ? !n.read : n.read));

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold mb-1">Notifications</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Stay updated with your activity.</p>
        </div>
        <button onClick={markAllRead} className="text-sm font-semibold flex items-center gap-1.5" style={{ color: 'var(--brand)' }}>
          <FiCheck size={14} /> Mark all read
        </button>
      </div>

      <Tabs
        tabs={[
          { value: 'all', label: 'All', count: notifications.length },
          { value: 'unread', label: 'Unread', count: notifications.filter((n) => !n.read).length },
          { value: 'read', label: 'Read', count: notifications.filter((n) => n.read).length },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="mt-6 space-y-2">
        {filtered.length === 0 ? (
          <EmptyState icon={FiBell} title="No notifications" description="You're all caught up! Check back later for updates." />
        ) : filtered.map((n) => {
          const Icon = iconMap[n.type] || FiBell;
          return (
            <Link
              key={n.id}
              to={n.link}
              onClick={() => markRead(n.id)}
              className="card p-4 flex items-start gap-3 transition-colors"
              style={{ background: n.read ? 'var(--bg-card)' : 'var(--brand-light)' }}
            >
              {n.avatar ? (
                <img src={n.avatar} alt="" className="w-10 h-10 rounded-full shrink-0" />
              ) : (
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--bg-tertiary)' }}>
                  <Icon size={16} style={{ color: 'var(--brand)' }} />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{n.message}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{n.time}</p>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 shrink-0" />}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
