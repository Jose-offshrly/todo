import { useLocalStorage } from "./useLocalStorage";

export function useTodos() {
  const [todos, setTodos] = useLocalStorage("todos", [
    { id: crypto.randomUUID(), text: "Buy groceries", completed: false, createdAt: Date.now() },
    { id: crypto.randomUUID(), text: "Read a book", completed: false, createdAt: Date.now() },
    { id: crypto.randomUUID(), text: "Go for a walk", completed: true, createdAt: Date.now() },
  ]);

  function addTodo(text) {
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() },
    ]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  return { todos, addTodo, toggleTodo, deleteTodo, clearCompleted };
}
