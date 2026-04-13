export default function SortDropdown({
  onChange,
}: {
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative w-full md:w-60 group">
      {/* Select */}
      <select
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none pl-4 pr-10 py-3 rounded-2xl border border-gray-200 
                   bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                   transition-all duration-200 text-sm text-gray-700 cursor-pointer"
      >
        <option value="">⚙️ Sort products</option>
        <option value="price-low">💸 Price: Low → High</option>
        <option value="price-high">💰 Price: High → Low</option>
        <option value="name">🔤 Name: A → Z</option>
      </select>

      {/* Arrow */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}
