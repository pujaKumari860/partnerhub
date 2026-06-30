import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX, FiInbox } from 'react-icons/fi';
import SearchBar from '../components/common/SearchBar';
import FilterPanel from '../components/common/FilterPanel';
import RequestCard from '../components/common/RequestCard';
import Pagination from '../components/ui/Pagination';
import EmptyState from '../components/ui/EmptyState';
import { CardSkeleton } from '../components/ui/Loaders';
import Modal from '../components/ui/Modal';
import { requests } from '../data/requests';
import { categories } from '../data/categories';
import { useFilters, usePagination } from '../hooks/useCommon';
import { filterRequests } from '../utils/helpers';

export default function BrowseRequests() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { filters, update, clear } = useFilters({
    category: '', location: searchParams.get('loc') || '', experience: '', gender: '', availability: '', rating: 0,
  });

  const filtered = useMemo(
    () => filterRequests(requests, { ...filters, search }),
    [filters, search]
  );

  const { page, setPage, totalPages, paginated } = usePagination(filtered, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">Browse Requests</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Discover {requests.length}+ requests across all categories.</p>
      </div>

      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} placeholder="Search requests..." />
      </div>

      <button
        onClick={() => setMobileFilterOpen(true)}
        className="lg:hidden btn-secondary mb-6 w-full justify-center"
      >
        <FiFilter size={16} /> Filters
      </button>

      <div className="flex gap-8">
        <div className="hidden lg:block w-72 shrink-0">
          <FilterPanel filters={filters} onChange={update} onClear={clear} categories={categories} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {filtered.length} results found
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : paginated.length === 0 ? (
            <EmptyState
              icon={FiInbox}
              title="No requests found"
              description="Try adjusting your filters or search terms to find what you're looking for."
              action={<button onClick={clear} className="btn-primary">Clear Filters</button>}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map((r, i) => <RequestCard key={r.id} request={r} index={i} />)}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      <Modal isOpen={mobileFilterOpen} onClose={() => setMobileFilterOpen(false)} title="Filters" size="sm">
        <FilterPanel filters={filters} onChange={update} onClear={clear} categories={categories} />
      </Modal>
    </div>
  );
}
