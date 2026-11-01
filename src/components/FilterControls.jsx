
function FilterControls({ currentFilter, onFilterChange }) {
  return (
    <div className="filter-controls">
      <button
        type="button"
        className={currentFilter === "all" ? "active-filter" : ""}
        onClick={() => onFilterChange("all")}
      >
        All Topics
      </button>

      <button
        type="button"
        className={currentFilter === "incomplete" ? "active-filter" : ""}
        onClick={() => onFilterChange("incomplete")}
      >
        Incomplete
      </button>

      <button
        type="button"
        className={currentFilter === "completed" ? "active-filter" : ""}
        onClick={() => onFilterChange("completed")}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterControls;
