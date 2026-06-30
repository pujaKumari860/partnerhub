export function Loader({ size = 'md' }) {
  const sizes = { sm: 16, md: 28, lg: 40 };
  return (
    <div className="flex items-center justify-center p-6">
      <div
        className="rounded-full border-[3px] border-[color:var(--border)] animate-spin"
        style={{
          width: sizes[size],
          height: sizes[size],
          borderTopColor: 'var(--brand)',
        }}
      />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card p-4 space-y-3">
      <div className="skeleton h-40 w-full rounded-xl" />
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-1/2" />
      <div className="flex gap-2 mt-2">
        <div className="skeleton h-6 w-16 rounded-full" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="card p-5 flex flex-col items-center text-center space-y-3">
      <div className="skeleton w-20 h-20 rounded-full" />
      <div className="skeleton h-4 w-2/3" />
      <div className="skeleton h-3 w-1/2" />
      <div className="skeleton h-8 w-full rounded-lg mt-2" />
    </div>
  );
}

export function ListSkeleton({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="skeleton w-10 h-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3 w-1/3" />
            <div className="skeleton h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
