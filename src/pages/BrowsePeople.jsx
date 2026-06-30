import { useState, useMemo } from 'react';
import { FiFilter, FiUsers } from 'react-icons/fi';
import SearchBar from '../components/common/SearchBar';
import FilterPanel from '../components/common/FilterPanel';
import UserCard from '../components/common/UserCard';
import Pagination from '../components/ui/Pagination';
import EmptyState from '../components/ui/EmptyState';
import { ProfileSkeleton } from '../components/ui/Loaders';
import Modal from '../components/ui/Modal';
import { users } from '../data/users';
import { categories } from '../data/categories';
import { useFilters, usePagination } from '../hooks/useCommon';
import { filterUsers } from '../utils/helpers';

export default function BrowsePeople() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const { filters, update, clear } = useFilters({
    category: '', location: '', experience: '', gender: '', availability: '', rating: 0,
  });

  const filtered = useMemo(
    () => filterUsers(users, { ...filters, search, location: filters.location || location }),
    [filters, search, location]
  );

  const { page, setPage, totalPages, paginated } = usePagination(filtered, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">Browse People</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Connect with {users.length}+ verified members across India.</p>
      </div>

      <div className="mb-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          location={location}
          onLocationChange={setLocation}
          placeholder="Search by name, skill, or interest..."
        />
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
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            {filtered.length} people found
          </p>

          {paginated.length === 0 ? (
            <EmptyState
              icon={FiUsers}
              title="No people found"
              description="Try adjusting your filters or search terms to discover more people."
              action={<button onClick={clear} className="btn-primary">Clear Filters</button>}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {paginated.map((u, i) => <UserCard key={u.id} user={u} index={i} />)}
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
