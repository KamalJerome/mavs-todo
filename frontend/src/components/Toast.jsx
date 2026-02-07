function Toast({ type = "success", message, onClose }) {
  if (!message) return null;

  const base =
    "fixed bottom-4 right-4 px-4 py-3 rounded-2xl shadow-lg text-sm flex items-center gap-3 max-w-xs border";
  const styles =
    type === "success"
      ? "bg-emerald-500/90 text-emerald-50 border-emerald-300/30"
      : "bg-rose-500/90 text-rose-50 border-rose-300/30";

  return (
    <div className={`${base} ${styles}`}>
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="ml-2 text-xs font-semibold underline underline-offset-2"
        >
          Close
        </button>
      )}
    </div>
  );
}

export default Toast;



