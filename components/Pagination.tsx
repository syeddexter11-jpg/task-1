"use client";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center items-center mt-10 gap-2 flex-wrap">
      {/* ⬅ Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm 
                   hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
                   transition"
      >
        ←
      </button>

      {/* 🔢 Pages */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
            ${
              currentPage === page
                ? "bg-indigo-600 text-white shadow-md scale-105"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
            }`}
        >
          {page}
        </button>
      ))}

      {/* ➡ Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-xl border border-gray-200 bg-white shadow-sm 
                   hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
                   transition"
      >
        →
      </button>
    </div>
  );
}
