export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      {/* 🔄 Spinner */}
      <div className="relative w-12 h-12">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>

        {/* Animated ring */}
        <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
      </div>

      {/* 📝 Text */}
      <p className="text-sm text-gray-500 animate-pulse">Loading products...</p>
    </div>
  );
}
