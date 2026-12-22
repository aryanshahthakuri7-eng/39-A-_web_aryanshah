export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-start justify-center bg-[#FAF9F7] px-4 py-8 sm:items-center sm:py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E8E5E0] bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-[#222222]">{title}</h1>
        <p className="mt-1 text-sm text-[#6F6F6F]">{subtitle}</p>
        <div className="mt-6">{children}</div>
        {footer && (
          <p className="mt-6 text-center text-sm text-[#6F6F6F]">{footer}</p>
        )}
      </div>
    </div>
  );
}
