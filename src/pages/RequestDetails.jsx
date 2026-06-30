import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiMapPin, FiClock, FiDollarSign, FiUser, FiShare2, FiBookmark,
  FiFlag, FiArrowLeft, FiStar, FiCheckCircle
} from 'react-icons/fi';
import RequestCard from '../components/common/RequestCard';
import Button from '../components/ui/Button';
import { Badge } from '../components/ui/Primitives';
import { requests } from '../data/requests';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { timeAgo } from '../utils/helpers';

export default function RequestDetails() {
  const { id } = useParams();
  const request = requests.find((r) => r.id === id);
  const related = requests.filter((r) => r.category === request?.category && r.id !== id).slice(0, 3);
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!request) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-3">Request not found</h2>
        <Link to="/browse-requests" className="text-brand-500 font-semibold">Back to requests</Link>
      </div>
    );
  }

  const handleApply = () => {
    if (!isAuthenticated) return navigate('/login');
    showToast('Application sent successfully! 🎉');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/browse-requests" className="inline-flex items-center gap-1.5 text-sm font-semibold mb-6" style={{ color: 'var(--text-secondary)' }}>
        <FiArrowLeft size={15} /> Back to Requests
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden mb-6">
            <div className="relative h-72">
              <img src={request.image} alt={request.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge color="brand">{request.category}</Badge>
                {request.urgent && <Badge color="red">Urgent</Badge>}
              </div>
            </div>
            <div className="p-6">
              <h1 className="text-2xl font-extrabold mb-4">{request.title}</h1>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <FiMapPin size={15} /> {request.location}
                </div>
                <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <FiClock size={15} /> {request.date} • {request.time}
                </div>
                <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <FiDollarSign size={15} /> {request.budget}
                </div>
              </div>
              <h3 className="font-bold mb-2">Description</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>{request.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Skill Level', value: request.skillLevel },
                  { label: 'Gender Pref.', value: request.genderPreference },
                  { label: 'Age Pref.', value: request.agePreference },
                  { label: 'Posted', value: timeAgo(request.postedAt) },
                ].map((item) => (
                  <div key={item.label} className="p-3 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                    <p className="text-xs mb-1" style={{ color: 'var(--text-tertiary)' }}>{item.label}</p>
                    <p className="text-sm font-semibold">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {request.tags.map((t) => <span key={t} className="chip">#{t}</span>)}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="space-y-5">
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <img src={request.authorAvatar} alt={request.authorName} className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-bold flex items-center gap-1">{request.authorName} <FiCheckCircle size={13} className="text-blue-500" /></p>
                <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <FiStar size={11} className="text-amber-400 fill-amber-400" /> {request.authorRating} rating
                </div>
              </div>
            </div>
            <Button onClick={handleApply} className="w-full justify-center mb-2">Apply Now</Button>
            <Link to={`/users/${request.author}`}>
              <Button variant="secondary" className="w-full justify-center">View Profile</Button>
            </Link>
          </div>

          <div className="card p-5 flex items-center justify-around">
            <button className="flex flex-col items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <FiBookmark size={18} /> Save
            </button>
            <button className="flex flex-col items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <FiShare2 size={18} /> Share
            </button>
            <button className="flex flex-col items-center gap-1.5 text-xs text-red-500">
              <FiFlag size={18} /> Report
            </button>
          </div>

          <div className="card p-5">
            <h4 className="font-bold text-sm mb-3">Activity</h4>
            <div className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <div className="flex justify-between"><span>Applicants</span><span className="font-semibold">{request.applicants}</span></div>
              <div className="flex justify-between"><span>Saved</span><span className="font-semibold">{request.saved}</span></div>
              <div className="flex justify-between"><span>Views</span><span className="font-semibold">{request.views}</span></div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <h3 className="text-xl font-bold mb-6">Related Requests</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r, i) => <RequestCard key={r.id} request={r} index={i} />)}
          </div>
        </div>
      )}
    </div>
  );
}
