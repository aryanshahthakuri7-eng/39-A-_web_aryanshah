const variants = {
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export default function Alert({ type, variant, children }) {
  if (!children) return null;
  const resolved = type || variant || "error";
  return (
    <div
      role="alert"
      className={`rounded-lg border px-4 py-3 text-sm ${variants[resolved] || variants.error}`}
    >
      {children}
    </div>
  );
}
