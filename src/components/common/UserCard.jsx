import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiStar, FiCheckCircle, FiMessageCircle } from 'react-icons/fi';
import { Badge } from '../ui/Primitives';

export default function UserCard({ user, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="card p-5 flex flex-col items-center text-center group"
    >
      <Link to={`/users/${user.id}`} className="contents">
        <div className="relative mb-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover ring-4 transition-transform group-hover:scale-105"
            style={{ '--tw-ring-color': 'var(--brand-light)', ringColor: 'var(--brand-light)' }}
          />
          {user.online && (
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2" style={{ borderColor: 'var(--bg-card)' }} />
          )}
        </div>
        <div className="flex items-center gap-1 mb-0.5">
          <h3 className="font-bold text-base">{user.name}</h3>
          {user.verified && <FiCheckCircle size={14} className="text-blue-500" />}
        </div>
        <div className="flex items-center gap-1 text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
          <FiMapPin size={12} /> {user.location}
        </div>
        <div className="flex items-center gap-1 mb-3">
          <FiStar size={13} className="text-amber-400 fill-amber-400" />
          <span className="text-sm font-semibold">{user.rating}</span>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>({user.reviewCount})</span>
        </div>
        <div className="flex flex-wrap gap-1.5 justify-center mb-4">
          {user.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} color="gray">{skill}</Badge>
          ))}
        </div>
      </Link>
      <button className="btn-secondary w-full justify-center text-sm">
        <FiMessageCircle size={15} /> Message
      </button>
    </motion.div>
  );
}
