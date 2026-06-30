import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiEdit2, FiStar, FiCheckCircle, FiClock, FiAward } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { Badge, Tabs } from '../components/ui/Primitives';
import { ReviewCard } from '../components/common/Cards';
import { reviews } from '../data/reviews';
import { useState } from 'react';

export default function Profile() {
  const { user } = useAuth();
  const [tab, setTab] = useState('about');
  const myReviews = reviews.slice(0, 2);

  return (
    <div>
      <div className="card overflow-hidden mb-6">
        <div className="h-36 relative" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <img src={user?.cover} alt="" className="w-full h-full object-cover opacity-60" />
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 mb-4">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-24 h-24 rounded-2xl object-cover ring-4"
              style={{ ringColor: 'var(--bg-card)', border: '4px solid var(--bg-card)' }}
            />
            <div className="flex-1 sm:pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold">{user?.name}</h1>
                {user?.verified && <FiCheckCircle size={16} className="text-blue-500" />}
              </div>
              <p className="text-sm flex items-center gap-1.5 mt-1" style={{ color: 'var(--text-secondary)' }}>
                <FiMapPin size={13} /> {user?.location}
              </p>
            </div>
            <Link to="/edit-profile">
              <button className="btn-secondary"><FiEdit2 size={14} /> Edit Profile</button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 mb-5">
            <div className="flex items-center gap-1.5">
              <FiStar size={15} className="text-amber-400 fill-amber-400" />
              <span className="font-semibold text-sm">{user?.rating}</span>
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>({user?.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <FiClock size={14} /> {user?.availability}
            </div>
            <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <FiAward size={14} /> {user?.experience}
            </div>
          </div>

          <Tabs
            tabs={[
              { value: 'about', label: 'About' },
              { value: 'reviews', label: 'Reviews', count: myReviews.length },
              { value: 'photos', label: 'Photos' },
            ]}
            active={tab}
            onChange={setTab}
          />
        </div>
      </div>

      {tab === 'about' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card p-6">
            <h3 className="font-bold mb-3">Bio</h3>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>{user?.bio}</p>

            <h3 className="font-bold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {user?.skills?.map((s) => <Badge key={s} color="brand">{s}</Badge>)}
            </div>

            <h3 className="font-bold mb-3">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {user?.languages?.map((l) => <Badge key={l} color="gray">{l}</Badge>)}
            </div>
          </div>
          <div className="card p-6">
            <h3 className="font-bold mb-4">Quick Stats</h3>
            <div className="space-y-4">
              {[
                { label: 'Connections', value: user?.connections ?? 12 },
                { label: 'Response Rate', value: '96%' },
                { label: 'Member Since', value: '2023' },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
                  <span className="font-semibold">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {myReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
      )}

      {tab === 'photos' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <img key={i} src={`https://picsum.photos/seed/profile${i}/300/300`} alt="" className="rounded-xl aspect-square object-cover" />
          ))}
        </div>
      )}
    </div>
  );
}
