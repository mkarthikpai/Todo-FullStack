import { useState, useEffect } from "react";

const API = "/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setTodos(data);
    } catch {
      setError(
        "Failed to connect to server. Make sure the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function addTodo(e) {
    e.preventDefault();
    const title = input.trim();
    if (!title) return;
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const newTodo = await res.json();
    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
  }

  async function toggleTodo(todo) {
    const res = await fetch(`${API}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function saveEdit(id) {
    const title = editText.trim();
    if (!title) return;
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setEditId(null);
    setEditText("");
  }

  async function deleteTodo(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  async function clearCompleted() {
    const completed = todos.filter((t) => t.completed);
    await Promise.all(
      completed.map((t) => fetch(`${API}/${t.id}`, { method: "DELETE" })),
    );
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-5xl font-bold text-center text-purple-700 mb-2 tracking-tight">
          Todo App
        </h1>
        <p className="text-center text-purple-400 mb-8 text-sm">
          Stay organised. Get things done.
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-4 text-sm text-center">
            {error}
          </div>
        )}

        {/* Add form */}
        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 rounded-xl border border-purple-200 bg-white px-4 py-3 text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-3 rounded-xl shadow-sm transition-colors"
          >
            Add
          </button>
        </form>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {loading ? (
            <p className="text-center text-gray-400 py-12">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-12">
              {filter === "all"
                ? "No todos yet. Add one above!"
                : `No ${filter} todos.`}
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {filtered.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center gap-3 px-4 py-3 group hover:bg-purple-50 transition-colors"
                >
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleTodo(todo)}
                    className={`w-6 h-6 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
                      todo.completed
                        ? "bg-purple-500 border-purple-500 text-white"
                        : "border-gray-300 hover:border-purple-400"
                    }`}
                  >
                    {todo.completed && (
                      <svg className="w-3 h-3" viewBox="0 0 12 10" fill="none">
                        <path
                          d="M1 5l3.5 3.5L11 1"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>

                  {/* Text / Edit */}
                  {editId === todo.id ? (
                    <input
                      autoFocus
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onBlur={() => saveEdit(todo.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit(todo.id);
                        if (e.key === "Escape") {
                          setEditId(null);
                          setEditText("");
                        }
                      }}
                      className="flex-1 rounded-lg border border-purple-300 px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    />
                  ) : (
                    <span
                      onDoubleClick={() => {
                        setEditId(todo.id);
                        setEditText(todo.title);
                      }}
                      className={`flex-1 text-gray-700 text-sm cursor-pointer select-none ${todo.completed ? "line-through text-gray-400" : ""}`}
                      title="Double-click to edit"
                    >
                      {todo.title}
                    </span>
                  )}

                  {/* Actions */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {editId !== todo.id && (
                      <button
                        onClick={() => {
                          setEditId(todo.id);
                          setEditText(todo.title);
                        }}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-purple-600 hover:bg-purple-100 transition-colors"
                        title="Edit"
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                    )}
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Footer */}
          {todos.length > 0 && (
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
              <span>
                {activeCount} item{activeCount !== 1 ? "s" : ""} left
              </span>
              <div className="flex gap-1">
                {["all", "active", "completed"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2 py-1 rounded-md capitalize transition-colors ${
                      filter === f
                        ? "bg-purple-100 text-purple-700 font-medium"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                onClick={clearCompleted}
                className="hover:text-red-500 transition-colors"
              >
                Clear completed
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          Double-click a todo to edit it inline
        </p>
      </div>
    </div>
  );
}
