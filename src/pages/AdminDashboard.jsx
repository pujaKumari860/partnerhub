import { useState } from 'react';
import {
  FiUsers, FiList, FiGrid, FiFlag, FiBarChart2, FiSettings,
  FiTrendingUp, FiTrash2, FiCheckCircle, FiXCircle
} from 'react-icons/fi';
import { StatsCard } from '../components/common/Cards';
import { Tabs, Badge } from '../components/ui/Primitives';
import { users } from '../data/users';
import { requests } from '../data/requests';
import { categories } from '../data/categories';

const adminTabs = [
  { value: 'overview', label: 'Dashboard', icon: FiBarChart2 },
  { value: 'users', label: 'Manage Users', icon: FiUsers },
  { value: 'categories', label: 'Categories', icon: FiGrid },
  { value: 'requests', label: 'Manage Requests', icon: FiList },
  { value: 'reports', label: 'Reports', icon: FiFlag },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-extrabold mb-1">Admin Dashboard</h1>
      <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Manage your PartnerHub platform.</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {adminTabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            style={{
              background: tab === t.value ? 'var(--brand)' : 'var(--bg-tertiary)',
              color: tab === t.value ? 'white' : 'var(--text-secondary)',
            }}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <StatsCard icon={FiUsers} label="Total Users" value="50,284" color="brand" trend="+12% this month" />
            <StatsCard icon={FiList} label="Total Requests" value="8,492" color="green" trend="+8% this month" />
            <StatsCard icon={FiGrid} label="Categories" value={categories.length} color="orange" />
            <StatsCard icon={FiFlag} label="Pending Reports" value="14" color="pink" />
          </div>
          <div className="card p-6">
            <h3 className="font-bold mb-5">Category Performance</h3>
            <div className="space-y-4">
              {categories.map((c) => (
                <div key={c.id} className="flex items-center gap-4">
                  <span className="text-xl w-8">{c.icon}</span>
                  <span className="text-sm font-medium w-28 shrink-0">{c.name}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-tertiary)' }}>
                    <div className="h-full rounded-full" style={{ width: `${(c.count / 450) * 100}%`, background: c.color }} />
                  </div>
                  <span className="text-xs font-semibold w-12 text-right" style={{ color: 'var(--text-secondary)' }}>{c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: 'var(--border)' }}>
                {['User', 'Location', 'Category', 'Rating', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="p-4 font-semibold" style={{ color: 'var(--text-secondary)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b last:border-0" style={{ borderColor: 'var(--border-subtle)' }}>
                  <td className="p-4 flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full" />
                    <span className="font-medium">{u.name}</span>
                  </td>
                  <td className="p-4" style={{ color: 'var(--text-secondary)' }}>{u.location}</td>
                  <td className="p-4">{u.category}</td>
                  <td className="p-4">⭐ {u.rating}</td>
                  <td className="p-4"><Badge color={u.verified ? 'green' : 'orange'}>{u.verified ? 'Verified' : 'Pending'}</Badge></td>
                  <td className="p-4 flex gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-green-500"><FiCheckCircle size={15} /></button>
                    <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-red-500"><FiTrash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((c) => (
            <div key={c.id} className="card p-5 flex items-center gap-4">
              <span className="text-2xl">{c.icon}</span>
              <div className="flex-1">
                <p className="font-bold">{c.name}</p>
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{c.count} active</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)]"><FiSettings size={15} /></button>
            </div>
          ))}
        </div>
      )}

      {tab === 'requests' && (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: 'var(--border)' }}>
                {['Title', 'Category', 'Author', 'Applicants', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="p-4 font-semibold" style={{ color: 'var(--text-secondary)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id} className="border-b last:border-0" style={{ borderColor: 'var(--border-subtle)' }}>
                  <td className="p-4 font-medium max-w-xs truncate">{r.title}</td>
                  <td className="p-4">{r.category}</td>
                  <td className="p-4" style={{ color: 'var(--text-secondary)' }}>{r.authorName}</td>
                  <td className="p-4">{r.applicants}</td>
                  <td className="p-4"><Badge color="green">{r.status}</Badge></td>
                  <td className="p-4 flex gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-red-500"><FiTrash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'reports' && (
        <div className="space-y-3">
          {[
            { type: 'User Report', target: 'Spam messages from user', reporter: 'Priya Sharma', date: '2 days ago' },
            { type: 'Request Report', target: 'Inappropriate content', reporter: 'Rahul Verma', date: '4 days ago' },
            { type: 'User Report', target: 'Fake profile suspected', reporter: 'Ananya Iyer', date: '1 week ago' },
          ].map((r, i) => (
            <div key={i} className="card p-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <FiFlag size={14} className="text-red-500" />
                  <span className="font-semibold text-sm">{r.type}</span>
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{r.target} — reported by {r.reporter}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{r.date}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary text-xs !px-3 !py-1.5">Dismiss</button>
                <button className="btn-primary text-xs !px-3 !py-1.5">Take Action</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
