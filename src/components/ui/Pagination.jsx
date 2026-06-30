import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages, start + maxVisible - 1);
  if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  const btnBase = 'w-9 h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors';

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className={`${btnBase} disabled:opacity-40`}
        style={{ color: 'var(--text-secondary)' }}
      >
        <FiChevronLeft size={16} />
      </button>
      {start > 1 && (
        <>
          <button onClick={() => onPageChange(1)} className={btnBase} style={{ color: 'var(--text-secondary)' }}>1</button>
          {start > 2 && <span style={{ color: 'var(--text-tertiary)' }}>...</span>}
        </>
      )}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={btnBase}
          style={{
            background: p === currentPage ? 'var(--brand)' : 'transparent',
            color: p === currentPage ? 'white' : 'var(--text-secondary)',
          }}
        >
          {p}
        </button>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span style={{ color: 'var(--text-tertiary)' }}>...</span>}
          <button onClick={() => onPageChange(totalPages)} className={btnBase} style={{ color: 'var(--text-secondary)' }}>
            {totalPages}
          </button>
        </>
      )}
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className={`${btnBase} disabled:opacity-40`}
        style={{ color: 'var(--text-secondary)' }}
      >
        <FiChevronRight size={16} />
      </button>
    </div>
  );
}
