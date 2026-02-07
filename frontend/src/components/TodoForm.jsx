import { useState, useEffect } from "react";

const EMPTY_FORM = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
};

function TodoForm({ initial, onSubmit, submitLabel = "Create" }) {
  const [values, setValues] = useState(EMPTY_FORM);

  useEffect(() => {
    if (initial) {
      setValues({
        title: initial.title ?? "",
        description: initial.description ?? "",
        priority: initial.priority ?? "medium",
        dueDate: initial.dueDate
          ? new Date(initial.dueDate).toISOString().slice(0, 10)
          : "",
      });
    }
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({
      ...values,
      dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
    });
    if (!initial) {
      setValues(EMPTY_FORM);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="panel space-y-3 p-4 max-w-full">
      <div>
        <label
          className="block text-xs font-medium text-slate-300 mb-1"
          htmlFor="todo-title"
        >
          Title<span className="text-rose-400">*</span>
        </label>
        <input
          id="todo-title"
          name="title"
          value={values.title}
          onChange={handleChange}
          required
          maxLength={120}
          className="field"
          placeholder="e.g. Finish project plan"
        />
      </div>

      <div>
        <label
          className="block text-xs font-medium text-slate-300 mb-1"
          htmlFor="todo-description"
        >
          Description
        </label>
        <textarea
          id="todo-description"
          name="description"
          value={values.description}
          onChange={handleChange}
          rows={3}
          className="field"
          placeholder="Optional notes..."
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="min-w-0">
          <label
            className="block text-xs font-medium text-slate-300 mb-1"
            htmlFor="todo-priority"
          >
            Priority
          </label>
          <select
            id="todo-priority"
            name="priority"
            value={values.priority}
            onChange={handleChange}
            className="select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="min-w-0">
          <label
            className="block text-xs font-medium text-slate-300 mb-1"
            htmlFor="todo-due-date"
          >
            Due date<span className="text-rose-400">*</span>
          </label>
          <input
            type="date"
            id="todo-due-date"
            name="dueDate"
            value={values.dueDate}
            onChange={handleChange}
            required={!initial}
            className="field"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button type="submit" className="button-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
