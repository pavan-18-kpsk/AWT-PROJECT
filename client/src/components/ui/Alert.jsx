const styles = {
  error: "border-rose-200 bg-rose-50 text-rose-700",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  info: "border-indigo-200 bg-indigo-50 text-indigo-700",
};

const Alert = ({ type = "info", message }) => {
  if (!message) return null;
  return (
    <div
      role="alert"
      className={`animate-fade-in flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${styles[type] || styles.info}`}
    >
      <span className="mt-0.5 font-bold">
        {type === "error" ? "!" : type === "success" ? "\u2713" : "i"}
      </span>
      <span>{message}</span>
    </div>
  );
};

export default Alert;