import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiEye, FiPlusCircle, FiInbox } from 'react-icons/fi';
import { Tabs, Badge } from '../components/ui/Primitives';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import { myRequests as initialRequests } from '../data/requests';
import { useToast } from '../context/ToastContext';
import { timeAgo } from '../utils/helpers';

export default function MyRequests() {
  const [tab, setTab] = useState('all');
  const [myRequests, setMyRequests] = useState(initialRequests);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const filtered = tab === 'all' ? myRequests : myRequests.filter((r) => r.status.toLowerCase() === tab);

  const counts = {
    all: myRequests.length,
    published: myRequests.filter((r) => r.status === 'Published').length,
    draft: myRequests.filter((r) => r.status === 'Draft').length,
    closed: myRequests.filter((r) => r.status === 'Closed').length,
  };

  const handleDelete = () => {
    setMyRequests((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    showToast('Request deleted successfully');
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold mb-1">My Requests</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage all your posted requests in one place.</p>
        </div>
        <Link to="/create-request">
          <Button icon={FiPlusCircle}>New Request</Button>
        </Link>
      </div>

      <Tabs
        tabs={[
          { value: 'all', label: 'All', count: counts.all },
          { value: 'published', label: 'Published', count: counts.published },
          { value: 'draft', label: 'Draft', count: counts.draft },
          { value: 'closed', label: 'Closed', count: counts.closed },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="mt-6">
        {filtered.length === 0 ? (
          <EmptyState
            icon={FiInbox}
            title="No requests here"
            description="You haven't posted any requests in this category yet."
            action={<Link to="/create-request"><Button>Create Request</Button></Link>}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((r) => (
              <div key={r.id} className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-bold">{r.title}</h3>
                    <Badge color={r.status === 'Published' ? 'green' : r.status === 'Draft' ? 'orange' : 'gray'}>
                      {r.status}
                    </Badge>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {r.category} • {r.location} • Posted {timeAgo(r.postedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-xs mr-2" style={{ color: 'var(--text-tertiary)' }}>
                    <FiEye size={13} /> {r.applicants} applicants
                  </span>
                  <button className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)]"><FiEdit2 size={15} /></button>
                  <button onClick={() => setDeleteTarget(r)} className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] text-red-500">
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Request" size="sm">
        <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          Are you sure you want to delete "<strong>{deleteTarget?.title}</strong>"? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={handleDelete} className="flex-1 justify-center">Delete</Button>
          <Button variant="secondary" onClick={() => setDeleteTarget(null)} className="flex-1 justify-center">Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}
