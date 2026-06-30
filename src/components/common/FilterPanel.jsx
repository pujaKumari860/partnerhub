import { useState } from 'react';
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi';
import { Select } from '../ui/FormFields';

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <button onClick={() => setOpen((o) => !o)} className="flex items-center justify-between w-full mb-2.5">
        <span className="text-sm font-semibold">{title}</span>
        <FiChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} style={{ color: 'var(--text-tertiary)' }} />
      </button>
      {open && children}
    </div>
  );
}

export default function FilterPanel({ filters, onChange, onClear, categories = [] }) {
  return (
    <div className="card p-5 sticky top-20">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <FiFilter size={16} style={{ color: 'var(--brand)' }} />
          <h3 className="font-bold">Filters</h3>
        </div>
        <button onClick={onClear} className="text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--text-tertiary)' }}>
          <FiX size={12} /> Clear all
        </button>
      </div>

      {categories.length > 0 && (
        <FilterSection title="Category">
          <Select
            value={filters.category}
            onChange={(e) => onChange('category', e.target.value)}
            options={[{ value: '', label: 'All Categories' }, ...categories.map((c) => ({ value: c.name || c, label: c.name || c }))]}
          />
        </FilterSection>
      )}

      <FilterSection title="Location">
        <input
          className="input-field"
          placeholder="Enter city"
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
        />
      </FilterSection>

      <FilterSection title="Experience Level">
        <div className="space-y-2">
          {['Beginner', 'Intermediate', 'Advanced', 'Expert'].map((level) => (
            <label key={level} className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
              <input
                type="checkbox"
                className="custom-check"
                checked={filters.experience === level}
                onChange={() => onChange('experience', filters.experience === level ? '' : level)}
              />
              {level}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Gender">
        <div className="flex gap-2 flex-wrap">
          {['Any', 'Male', 'Female'].map((g) => (
            <button
              key={g}
              onClick={() => onChange('gender', g)}
              className={`chip ${filters.gender === g ? 'active' : ''}`}
            >
              {g}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Availability" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {['Mornings', 'Evenings', 'Weekends', 'Flexible'].map((a) => (
            <button
              key={a}
              onClick={() => onChange('availability', filters.availability === a ? '' : a)}
              className={`chip ${filters.availability === a ? 'active' : ''}`}
            >
              {a}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Minimum Rating" defaultOpen={false}>
        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={filters.rating || 0}
          onChange={(e) => onChange('rating', e.target.value)}
          className="w-full accent-brand-500"
        />
        <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>
          <span>0</span>
          <span className="font-semibold" style={{ color: 'var(--brand)' }}>{filters.rating || 0}+</span>
          <span>5</span>
        </div>
      </FilterSection>
    </div>
  );
}
