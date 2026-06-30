import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import CategoryCard from '../components/common/CategoryCard';
import RequestCard from '../components/common/RequestCard';
import { categories, subCategories } from '../data/categories';
import { requests } from '../data/requests';

export function Categories() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-extrabold mb-3">All Categories</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Explore every way to connect — from sports and fitness to learning, travel, and professional work.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.id} category={cat} index={i} />
        ))}
      </div>
    </div>
  );
}

export function CategoryDetail() {
  const { id } = useParams();
  const category = categories.find((c) => c.id === id);
  const subs = subCategories[id] || [];
  const relatedRequests = requests.filter((r) => r.category.toLowerCase() === category?.name.toLowerCase());

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-3">Category not found</h2>
        <Link to="/categories" className="text-brand-500 font-semibold">Back to categories</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/categories" className="inline-flex items-center gap-1.5 text-sm font-semibold mb-6" style={{ color: 'var(--text-secondary)' }}>
        <FiArrowLeft size={15} /> Back to Categories
      </Link>

      <div className="card p-8 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shrink-0" style={{ background: `${category.color}1A` }}>
          {category.icon}
        </div>
        <div>
          <h1 className="text-2xl font-extrabold mb-2">{category.name}</h1>
          <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>{category.description}</p>
          <span className="text-sm font-semibold" style={{ color: category.color }}>{category.count} active members</span>
        </div>
      </div>

      {subs.length > 0 && (
        <div className="mb-10">
          <h3 className="font-bold text-lg mb-4">Popular in {category.name}</h3>
          <div className="flex flex-wrap gap-2">
            {subs.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">Related Requests</h3>
          <Link to="/browse-requests" className="text-sm font-semibold flex items-center gap-1" style={{ color: 'var(--brand)' }}>
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        {relatedRequests.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No requests yet in this category. Be the first to post!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {relatedRequests.map((r, i) => <RequestCard key={r.id} request={r} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
