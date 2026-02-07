import { Link } from "react-router-dom";

function Badge({ children, color }) {
  const colors = {
    green: "chip chip-green",
    yellow: "chip chip-yellow",
    red: "chip chip-red",
    gray: "chip chip-gray",
  };
  return (
    <span
      className={colors[color]}
    >
      {children}
    </span>
  );
}

function TodoCard({ todo, onToggle, onDelete }) {
  const priorityColor =
    todo.priority === "high"
      ? "red"
      : todo.priority === "low"
      ? "green"
      : "yellow";

  return (
    <article className="panel-soft p-4 shadow-sm transition hover:border-slate-600 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-semibold text-slate-50">
            <span className={todo.isDone ? "line-through text-slate-400" : ""}>
              {todo.title}
            </span>
          </h2>
          {todo.description && (
            <p className="text-xs sm:text-sm text-slate-400 line-clamp-2">
              {todo.description}
            </p>
          )}
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge color={priorityColor}>{todo.priority}</Badge>
            <Badge color={todo.isDone ? "green" : "gray"}>
              {todo.isDone ? "Done" : "Pending"}
            </Badge>
            {todo.dueDate && (
              <Badge color="gray">
                Due {new Date(todo.dueDate).toLocaleDateString()}
              </Badge>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onToggle(todo.id)}
            className="button-primary px-2 py-1 text-[11px]"
          >
            {todo.isDone ? "Mark Pending" : "Mark Done"}
          </button>
          <Link
            to={`/todos/${todo.id}`}
            className="button-outline px-2 py-1 text-[11px] text-center"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            className="button-danger px-2 py-1 text-[11px]"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TodoCard;



