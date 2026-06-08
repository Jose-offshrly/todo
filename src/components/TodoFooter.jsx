export function TodoFooter({ todos, onClearCompleted }) {
  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  if (todos.length === 0) return null;

  return (
    <div className="flex items-center justify-between px-4 py-2 text-sm text-gray-400 border-t border-gray-100">
      <span>
        {activeCount} {activeCount === 1 ? "item" : "items"} left
      </span>
      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className="hover:text-gray-600 transition-colors"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
