const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
]

// search box, filter buttons and the clear completed button
function TaskFilters({ search, onSearchChange, filter, onFilterChange, onClearCompleted }) {
  return (
    <div className="filters">
      <input
        type="search"
        className="search-input"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search tasks"
      />

      <div className="filter-buttons">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            className={filter === item.value ? 'filter-btn active' : 'filter-btn'}
            onClick={() => onFilterChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button className="btn btn-outline" onClick={onClearCompleted}>
        Clear completed
      </button>
    </div>
  )
}

export default TaskFilters
