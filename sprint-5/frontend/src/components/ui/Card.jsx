export default function Card({ className = "", children }) {
  return (
    <div
      className={`rounded-2xl border border-[#E8E5E0] bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
