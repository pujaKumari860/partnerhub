import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiUsers, FiBookmark, FiZap } from 'react-icons/fi';
import { Badge } from '../ui/Primitives';

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 1) return 'Just now';
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function RequestCard({ request, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
    >
      <Link to={`/requests/${request.id}`} className="card group flex flex-col overflow-hidden h-full">
        <div className="relative h-44 overflow-hidden">
          <img
            src={request.image}
            alt={request.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <Badge color="brand">{request.category}</Badge>
            {request.urgent && <Badge color="red"><FiZap size={11} /> Urgent</Badge>}
          </div>
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform"
          >
            <FiBookmark size={14} style={{ color: 'var(--text-primary)' }} />
          </button>
        </div>
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-bold text-base mb-2 line-clamp-2 group-hover:text-brand-500 transition-colors">
            {request.title}
          </h3>
          <div className="flex items-center gap-1.5 text-xs mb-1.5" style={{ color: 'var(--text-secondary)' }}>
            <FiMapPin size={13} /> {request.location}
          </div>
          <div className="flex items-center gap-1.5 text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>
            <FiClock size={13} /> {request.date} • {request.time}
          </div>
          <div className="flex items-center justify-between mt-auto pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-1.5">
              <img src={request.authorAvatar} alt={request.authorName} className="w-6 h-6 rounded-full" />
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{request.authorName}</span>
            </div>
            <span className="text-xs font-semibold" style={{ color: 'var(--brand)' }}>{request.budget}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
