import { FiSearch, FiMapPin } from 'react-icons/fi';

export default function SearchBar({ value, onChange, location, onLocationChange, onSubmit, placeholder = 'What are you looking for?' }) {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }}
      className="card flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 w-full"
    >
      <div className="flex items-center gap-2.5 flex-1 px-3 py-2">
        <FiSearch size={18} style={{ color: 'var(--text-tertiary)' }} />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: 'var(--text-primary)' }}
        />
      </div>
      {onLocationChange && (
        <>
          <div className="hidden sm:block w-px h-7" style={{ background: 'var(--border)' }} />
          <div className="flex items-center gap-2.5 flex-1 px-3 py-2">
            <FiMapPin size={18} style={{ color: 'var(--text-tertiary)' }} />
            <input
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
              placeholder="Location"
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
        </>
      )}
      <button type="submit" className="btn-primary justify-center shrink-0">
        <FiSearch size={16} /> Search
      </button>
    </form>
  );
}
