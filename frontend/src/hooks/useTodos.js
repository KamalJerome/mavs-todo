import { useEffect, useState, useCallback } from "react";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
} from "../api/todos";

export function useTodos(filters) {
  const [data, setData] = useState({ items: [], total: 0, page: 1, pageSize: 10 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchTodos(filters);
      setData(result);
    } catch (err) {
      setError(err.message || "Failed to load todos");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  const create = async (payload) => {
    await createTodo(payload);
    await load();
  };

  const update = async (id, payload) => {
    await updateTodo(id, payload);
    await load();
  };

  const toggle = async (id) => {
    // optimistic toggle
    setData((prev) => ({
      ...prev,
      items: prev.items.map((t) =>
        t.id === id ? { ...t, isDone: !t.isDone } : t
      ),
    }));
    try {
      await toggleTodo(id);
      await load();
    } catch (err) {
      setError(err.message || "Failed to toggle todo");
      await load();
    }
  };

  const remove = async (id) => {
    await deleteTodo(id);
    await load();
  };

  return {
    data,
    loading,
    error,
    create,
    update,
    toggle,
    remove,
    refetch: load,
  };
}



