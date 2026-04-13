export default function SearchBar({
  onChange,
}: {
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative w-full group">
      {/* 🔍 Icon */}
      <span
        className="absolute left-4 top-1/2 -translate-y-1/2 
                       text-lg text-gray-500 
                       group-focus-within:text-indigo-600 
                       transition z-10 flex items-center justify-center"
      >
        🔍
      </span>

      {/* Input */}
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm
                   shadow-sm hover:shadow-md
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                   transition-all duration-200 placeholder:text-gray-400 text-sm"
      />
    </div>
  );
}
