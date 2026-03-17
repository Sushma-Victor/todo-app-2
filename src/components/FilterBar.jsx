const FILTERS = ["All", "Active", "Completed"];

export default function FilterBar({ filter, onFilterChange }) {
  return (
    <div className="filter-bar">
      <span className="filter-label">View</span>
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`filter-btn ${filter === f ? "active" : ""}`}
          onClick={() => onFilterChange(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}