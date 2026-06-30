import { FiStar } from 'react-icons/fi';

export function ReviewCard({ review }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3 mb-3">
        <img src={review.reviewerAvatar} alt={review.reviewerName} className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-semibold text-sm">{review.reviewerName}</p>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i} size={12} className={i < review.rating ? 'text-amber-400 fill-amber-400' : ''} style={{ color: i < review.rating ? undefined : 'var(--border)' }} />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{review.comment}</p>
    </div>
  );
}

export function StatsCard({ icon: Icon, label, value, color = 'brand', trend }) {
  const colors = {
    brand: { bg: 'var(--brand-light)', text: 'var(--brand)' },
    green: { bg: 'rgba(34,197,94,0.12)', text: '#16a34a' },
    orange: { bg: 'rgba(249,115,22,0.12)', text: '#ea580c' },
    pink: { bg: 'rgba(236,72,153,0.12)', text: '#db2777' },
  };
  const c = colors[color] || colors.brand;
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: c.bg }}>
          <Icon size={18} style={{ color: c.text }} />
        </div>
        {trend && (
          <span className="text-xs font-semibold text-green-500">{trend}</span>
        )}
      </div>
      <p className="text-2xl font-extrabold mb-0.5">{value}</p>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{label}</p>
    </div>
  );
}
