const handleJson = async (res) => {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Request failed");
  }
  return res.json();
};

export const fetchTodos = async (params) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`/api/todos?${query}`);
  return handleJson(res);
};

export const fetchTodo = async (id) => {
  const res = await fetch(`/api/todos/${id}`);
  return handleJson(res);
};

export const createTodo = async (data) => {
  const res = await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleJson(res);
};

export const updateTodo = async (id, data) => {
  const res = await fetch(`/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleJson(res);
};

export const toggleTodo = async (id) => {
  const res = await fetch(`/api/todos/${id}/toggle`, {
    method: "PATCH",
  });
  return handleJson(res);
};

export const deleteTodo = async (id) => {
  const res = await fetch(`/api/todos/${id}`, {
    method: "DELETE",
  });
  return handleJson(res);
};



