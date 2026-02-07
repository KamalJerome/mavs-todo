import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { fetchTodo, updateTodo, deleteTodo } from "../api/todos";
import TodoForm from "../components/TodoForm";
import Toast from "../components/Toast";

function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ type: "success", message: "" });

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchTodo(id);
        setTodo(data);
      } catch (err) {
        setError(err.message || "Failed to load todo");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleUpdate = async (payload) => {
    try {
      await updateTodo(id, payload);
      setToast({ type: "success", message: "Todo updated" });
      navigate("/");
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Failed to update todo",
      });
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this todo?")) return;
    try {
      await deleteTodo(id);
      navigate("/");
    } catch (err) {
      setToast({
        type: "error",
        message: err.message || "Failed to delete todo",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-3">
        <Link
          to="/"
          className="text-xs text-emerald-300 hover:text-emerald-200 underline underline-offset-2">
          {"<- Back to list"}
        </Link>
        <div className="rounded-lg border border-rose-500/60 bg-rose-500/15 px-3 py-2 text-xs text-rose-100">
          Failed to load todo: {error}
        </div>
      </div>
    );
  }

  if (!todo) {
    return (
      <div className="space-y-3">
        <Link
          to="/"
          className="text-xs text-emerald-300 hover:text-emerald-200 underline underline-offset-2">
          {"<- Back to list"}
        </Link>
        <div className="rounded-lg border border-slate-800/70 bg-slate-900/70 px-3 py-4 text-sm text-slate-300">
          Todo not found.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/"
            className="text-xs text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
          >
            {"<- Back to list"}
          </Link>
          <h1 className="mt-2 text-2xl sm:text-3xl font-semibold text-slate-50">
            Edit todo
          </h1>
        </div>
        <button type="button" onClick={handleDelete} className="button-danger">
          Delete
        </button>
      </div>

      <TodoForm initial={todo} onSubmit={handleUpdate} submitLabel="Save" />

      <Toast
        type={toast.type}
        message={toast.message}
        onClose={() => setToast({ ...toast, message: "" })}
      />
    </div>
  );
}

export default TodoDetail;
