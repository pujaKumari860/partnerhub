export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(dateStr);
}

export function truncate(text, max = 100) {
  if (!text || text.length <= max) return text;
  return text.slice(0, max).trim() + '...';
}

export function classNames(...args) {
  return args.filter(Boolean).join(' ');
}

export function filterRequests(requests, filters) {
  return requests.filter((r) => {
    if (filters.search && !`${r.title} ${r.description} ${r.tags?.join(' ')}`.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.category && r.category !== filters.category) return false;
    if (filters.location && !r.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.experience && r.skillLevel !== filters.experience) return false;
    if (filters.gender && filters.gender !== 'Any' && r.genderPreference !== filters.gender && r.genderPreference !== 'Any') return false;
    return true;
  });
}

export function filterUsers(users, filters) {
  return users.filter((u) => {
    if (filters.search && !`${u.name} ${u.bio} ${u.skills?.join(' ')}`.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.category && u.category !== filters.category) return false;
    if (filters.location && !u.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.experience && u.experience !== filters.experience) return false;
    if (filters.gender && filters.gender !== 'Any' && u.gender !== filters.gender) return false;
    if (filters.availability && u.availability !== filters.availability) return false;
    if (filters.rating && u.rating < Number(filters.rating)) return false;
    return true;
  });
}
