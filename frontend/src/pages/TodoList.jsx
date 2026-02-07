import { useState } from "react";
import { useFilters } from "../hooks/useFilters";
import { useTodos } from "../hooks/useTodos";
import TodoForm from "../components/TodoForm";
import TodoCard from "../components/TodoCard";
import FiltersBar from "../components/FiltersBar";
import Pagination from "../components/Pagination";
import Toast from "../components/Toast";

function TodoList() {
  const [filters, setFilters] = useFilters();
  const { data, loading, error, create, toggle, remove } = useTodos(filters);
  const [toast, setToast] = useState({ type: "success", message: "" });

  const handleCreate = async (payload) => {
    try {
      await create(payload);
      setToast({ type: "success", message: "Todo created" });
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Failed to create todo",
      });
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggle(id);
      setToast({ type: "success", message: "Todo updated" });
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Failed to update todo",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this todo?")) return;
    try {
      await remove(id);
      setToast({ type: "success", message: "Todo deleted" });
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Failed to delete todo",
      });
    }
  };

  const page = Number(filters.page ?? "1");
  const pageSize = Number(filters.pageSize ?? "10");

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1.2fr)] items-start">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-50">
            ToDo App
          </h1>
          <p className="text-sm text-slate-300 max-w-md">
            Simple CRUD application to manage your tasks.
          </p>
        </div>
        <TodoForm onSubmit={handleCreate} submitLabel="Add todo" />
      </section>

      <FiltersBar filters={filters} onChange={setFilters} />

      <section className="mt-2 space-y-4 panel-soft p-4 sm:p-5">
        {loading && (
          <div className="flex justify-center py-10">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
          </div>
        )}

        {error && !loading && (
          <div className="rounded-lg border border-rose-500/60 bg-rose-500/15 px-3 py-2 text-xs text-rose-100">
            Failed to load todos: {error}
          </div>
        )}

        {!loading && data.items.length === 0 && !error && (
          <div className="rounded-lg border border-slate-800/70 bg-slate-900/70 px-3 py-4 text-sm text-slate-300">
            No todos found. Try adjusting your filters or create a new one.
          </div>
        )}

        <div className="grid gap-3">
          {data.items.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>

        <Pagination
          total={data.total}
          page={page}
          pageSize={pageSize}
          onPageChange={(nextPage) => setFilters({ page: String(nextPage) })}
        />
      </section>

      <Toast
        type={toast.type}
        message={toast.message}
        onClose={() => setToast({ ...toast, message: "" })}
      />
    </div>
  );
}

export default TodoList;



