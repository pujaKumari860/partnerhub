import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { FiMapPin, FiStar, FiCheckCircle, FiMessageCircle, FiArrowLeft, FiClock, FiAward, FiFlag } from 'react-icons/fi';
import { users } from '../data/users';
import { reviews } from '../data/reviews';
import { Badge, Tabs } from '../components/ui/Primitives';
import { ReviewCard } from '../components/common/Cards';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function UserProfile() {
  const { id } = useParams();
  const user = users.find((u) => u.id === id);
  const userReviews = reviews.filter((r) => r.targetUserId === id);
  const [tab, setTab] = useState('about');
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-3">User not found</h2>
        <Link to="/browse-people" className="text-brand-500 font-semibold">Back to people</Link>
      </div>
    );
  }

  const handleMessage = () => {
    if (!isAuthenticated) return navigate('/login');
    navigate('/messages');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/browse-people" className="inline-flex items-center gap-1.5 text-sm font-semibold mb-6" style={{ color: 'var(--text-secondary)' }}>
        <FiArrowLeft size={15} /> Back to People
      </Link>

      <div className="card overflow-hidden mb-6">
        <div className="h-32 relative">
          <img src={user.cover} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="px-6 pb-6 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 mb-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-2xl object-cover"
              style={{ border: '4px solid var(--bg-card)' }}
            />
            <div className="flex-1 sm:pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold">{user.name}</h1>
                {user.verified && <FiCheckCircle size={16} className="text-blue-500" />}
              </div>
              <p className="text-sm flex items-center gap-1.5 mt-1" style={{ color: 'var(--text-secondary)' }}>
                <FiMapPin size={13} /> {user.location}
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleMessage} icon={FiMessageCircle}>Message</Button>
              <Button variant="secondary" icon={FiFlag} className="!px-3" />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-5">
            <div className="flex items-center gap-1.5">
              <FiStar size={15} className="text-amber-400 fill-amber-400" />
              <span className="font-semibold text-sm">{user.rating}</span>
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>({user.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <FiClock size={14} /> {user.availability}
            </div>
            <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <FiAward size={14} /> {user.experience}
            </div>
          </div>

          <Tabs
            tabs={[
              { value: 'about', label: 'About' },
              { value: 'reviews', label: 'Reviews', count: userReviews.length },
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
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>{user.bio}</p>
            <h3 className="font-bold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {user.skills.map((s) => <Badge key={s} color="brand">{s}</Badge>)}
            </div>
            <h3 className="font-bold mb-3">Interests</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {user.interests.map((s) => <Badge key={s} color="gray">{s}</Badge>)}
            </div>
            <h3 className="font-bold mb-3">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {user.languages.map((l) => <Badge key={l} color="gray">{l}</Badge>)}
            </div>
          </div>
          <div className="card p-6">
            <h3 className="font-bold mb-4">Quick Stats</h3>
            <div className="space-y-4">
              {[
                { label: 'Connections', value: user.connections },
                { label: 'Response Rate', value: user.responseRate },
                { label: 'Member Since', value: new Date(user.joinedAt).getFullYear() },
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
          {userReviews.length === 0 ? (
            <p className="col-span-2 text-center py-10" style={{ color: 'var(--text-secondary)' }}>No reviews yet.</p>
          ) : userReviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
      )}

      {tab === 'photos' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <img key={i} src={`https://picsum.photos/seed/${user.id}photo${i}/300/300`} alt="" className="rounded-xl aspect-square object-cover" />
          ))}
        </div>
      )}
    </div>
  );
}
