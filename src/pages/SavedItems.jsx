import { useState } from 'react';
import { FiBookmark } from 'react-icons/fi';
import { Tabs } from '../components/ui/Primitives';
import EmptyState from '../components/ui/EmptyState';
import RequestCard from '../components/common/RequestCard';
import UserCard from '../components/common/UserCard';
import { requests } from '../data/requests';
import { users } from '../data/users';

export default function SavedItems() {
  const [tab, setTab] = useState('people');
  const savedUsers = users.slice(0, 3);
  const savedRequests = requests.slice(0, 4);

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-1">Saved Items</h1>
      <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>Your bookmarked people and requests.</p>

      <Tabs
        tabs={[
          { value: 'people', label: 'Saved People', count: savedUsers.length },
          { value: 'requests', label: 'Saved Requests', count: savedRequests.length },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="mt-6">
        {tab === 'people' ? (
          savedUsers.length === 0 ? (
            <EmptyState icon={FiBookmark} title="No saved people" description="Bookmark people you'd like to connect with later." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedUsers.map((u, i) => <UserCard key={u.id} user={u} index={i} />)}
            </div>
          )
        ) : savedRequests.length === 0 ? (
          <EmptyState icon={FiBookmark} title="No saved requests" description="Bookmark requests you're interested in." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedRequests.map((r, i) => <RequestCard key={r.id} request={r} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
