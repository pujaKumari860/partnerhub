export function Avatar({ src, name, size = 'md', online, className = '' }) {
  const sizes = { xs: 'w-7 h-7', sm: 'w-9 h-9', md: 'w-12 h-12', lg: 'w-16 h-16', xl: 'w-24 h-24' };
  const dotSizes = { xs: 'w-2 h-2', sm: 'w-2.5 h-2.5', md: 'w-3 h-3', lg: 'w-3.5 h-3.5', xl: 'w-4 h-4' };

  return (
    <div className={`relative shrink-0 ${sizes[size]} ${className}`}>
      <img
        src={src}
        alt={name}
        className="w-full h-full rounded-full object-cover ring-2"
        style={{ '--tw-ring-color': 'var(--bg-card)', borderColor: 'var(--border)' }}
      />
      {online !== undefined && (
        <span
          className={`absolute bottom-0 right-0 rounded-full ring-2 ${dotSizes[size]}`}
          style={{
            backgroundColor: online ? '#22c55e' : '#94a3b8',
            ringColor: 'var(--bg-card)',
            border: '2px solid var(--bg-card)',
          }}
        />
      )}
    </div>
  );
}

export function Badge({ children, color = 'brand', className = '' }) {
  const colors = {
    brand: { bg: 'var(--brand-light)', text: 'var(--brand)' },
    green: { bg: 'rgba(34,197,94,0.12)', text: '#16a34a' },
    orange: { bg: 'rgba(249,115,22,0.12)', text: '#ea580c' },
    red: { bg: 'rgba(239,68,68,0.12)', text: '#dc2626' },
    gray: { bg: 'var(--bg-tertiary)', text: 'var(--text-secondary)' },
  };
  const c = colors[color] || colors.brand;
  return (
    <span className={`badge ${className}`} style={{ background: c.bg, color: c.text }}>
      {children}
    </span>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: 'var(--bg-tertiary)' }}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-all relative"
          style={{
            color: active === tab.value ? 'white' : 'var(--text-secondary)',
            background: active === tab.value ? 'var(--brand)' : 'transparent',
          }}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="ml-1.5 opacity-80">({tab.count})</span>
          )}
        </button>
      ))}
    </div>
  );
}
