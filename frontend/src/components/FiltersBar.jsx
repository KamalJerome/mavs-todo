function FiltersBar({ filters, onChange }) {
  return (
    <div className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Search
          </label>
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search by title..."
            className="field"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => onChange({ status: e.target.value })}
            className="select"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Priority
          </label>
          <select
            value={filters.priority}
            onChange={(e) => onChange({ priority: e.target.value })}
            className="select"
          >
            <option value="">Any</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Sort by
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => onChange({ sortBy: e.target.value })}
            className="select"
          >
            <option value="createdAt">Created</option>
            <option value="updatedAt">Updated</option>
            <option value="priority">Priority</option>
            <option value="title">Title</option>
            <option value="dueDate">Due date</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1" htmlFor="sort-direction">
            Direction
          </label>
          <button
            id="sort-direction"
            type="button"
            onClick={() =>
              onChange({ sortDir: filters.sortDir === "asc" ? "desc" : "asc" })
            }
            className="button-outline w-full flex items-center justify-center gap-2"
            aria-pressed={filters.sortDir === "asc"}
            aria-label="Direction"
            title={`Sort ${filters.sortDir === "asc" ? "ascending" : "descending"}`}>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              width="20"
              height="20"
              style={{ transformOrigin: "center" }}
              className={`transition-transform ${
                filters.sortDir === "asc" ? "rotate-180" : ""
              }`}
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" d="M5 12l5-5 5 5" />
            </svg>
            <span className="text-sm">
              {filters.sortDir === "asc" ? "Ascending" : "Descending"}
            </span>
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Page size
          </label>
          <select
            value={filters.pageSize}
            onChange={(e) => onChange({ pageSize: e.target.value })}
            className="select w-24"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default FiltersBar;



