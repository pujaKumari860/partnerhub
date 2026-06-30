import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiList, FiUsers, FiBookmark, FiMessageSquare, FiBell, FiStar,
  FiPlusCircle, FiArrowRight, FiEye
} from 'react-icons/fi';
import { StatsCard } from '../components/common/Cards';
import { useAuth } from '../context/AuthContext';
import { myRequests } from '../data/requests';
import { notifications, conversations } from '../data/messages';
import { Avatar, Badge } from '../components/ui/Primitives';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { icon: FiList, label: 'Total Requests', value: myRequests.length, color: 'brand', trend: '+2 this week' },
    { icon: FiUsers, label: 'Total Connections', value: user?.connections ?? 12, color: 'green', trend: '+5 this week' },
    { icon: FiBookmark, label: 'Saved Items', value: 8, color: 'orange' },
    { icon: FiMessageSquare, label: 'Messages', value: conversations.length, color: 'pink' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold mb-1">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Here's what's happening with your account.</p>
        </div>
        <Link to="/create-request">
          <button className="btn-primary">
            <FiPlusCircle size={16} /> New Request
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map((s) => <StatsCard key={s.label} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity / Requests */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-lg">My Recent Requests</h3>
            <Link to="/my-requests" className="text-sm font-semibold flex items-center gap-1" style={{ color: 'var(--brand)' }}>
              View all <FiArrowRight size={13} />
            </Link>
          </div>
          <div className="space-y-3">
            {myRequests.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between p-4 rounded-xl"
                style={{ background: 'var(--bg-secondary)' }}
              >
                <div>
                  <p className="font-semibold text-sm mb-1">{r.title}</p>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{r.location} • {r.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <FiEye size={12} /> {r.applicants}
                  </span>
                  <Badge color={r.status === 'Published' ? 'green' : r.status === 'Draft' ? 'orange' : 'gray'}>
                    {r.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-lg">Notifications</h3>
            <Link to="/notifications" className="text-sm font-semibold" style={{ color: 'var(--brand)' }}>
              See all
            </Link>
          </div>
          <div className="space-y-4">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="flex items-start gap-3">
                {n.avatar ? (
                  <img src={n.avatar} alt="" className="w-8 h-8 rounded-full shrink-0" />
                ) : (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--brand-light)' }}>
                    <FiBell size={13} style={{ color: 'var(--brand)' }} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-relaxed" style={{ color: n.read ? 'var(--text-secondary)' : 'var(--text-primary)' }}>
                    {n.message}
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{n.time}</p>
                </div>
                {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Messages */}
      <div className="card p-6 mt-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg">Recent Messages</h3>
          <Link to="/messages" className="text-sm font-semibold flex items-center gap-1" style={{ color: 'var(--brand)' }}>
            Open inbox <FiArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {conversations.map((c) => (
            <Link
              key={c.id}
              to="/messages"
              className="flex items-center gap-3 p-3 rounded-xl transition-colors hover:bg-[var(--bg-tertiary)]"
              style={{ background: 'var(--bg-secondary)' }}
            >
              <Avatar src={c.avatar} name={c.name} size="sm" online={c.online} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{c.name}</p>
                <p className="text-xs truncate" style={{ color: 'var(--text-tertiary)' }}>{c.lastMessage}</p>
              </div>
              {c.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {c.unread}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
