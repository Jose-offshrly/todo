const FILTERS = ["all", "active", "completed"];

export function TodoFilter({ filter, onFilterChange }) {
  return (
    <div className="flex gap-1">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => onFilterChange(f)}
          className={`px-3 py-1 rounded-md text-sm capitalize transition-colors ${
            filter === f
              ? "bg-blue-500 text-white"
              : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
