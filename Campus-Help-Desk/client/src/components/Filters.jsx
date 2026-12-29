import { CATEGORIES, STATUSES } from '../options.js';

function Filters({ query, counts, onChange }) {
  const total = STATUSES.reduce((sum, s) => sum + (counts[s] ?? 0), 0);
  const tabs = [{ value: '', label: 'All', count: total },
    ...STATUSES.map(s => ({ value: s, label: s, count: counts[s] ?? 0 }))];

  return (
    <div className="filters">
      <div className="tabs" role="group" aria-label="Filter by status">
        {tabs.map(tab => (
          <button
            key={tab.label}
            type="button"
            aria-pressed={query.status === tab.value}
            onClick={() => onChange({ status: tab.value })}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>
      <input
        type="search"
        placeholder="Search by name, email or problem"
        aria-label="Search requests"
        value={query.search}
        onChange={e => onChange({ search: e.target.value })}
      />
      <select
        aria-label="Filter by category"
        value={query.category}
        onChange={e => onChange({ category: e.target.value })}
      >
        <option value="">All categories</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>
    </div>
  );
}

export default Filters;
