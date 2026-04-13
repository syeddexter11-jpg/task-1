export default function ProductCard({ product }: { product: any }) {
  return (
    <div
      className="group bg-white rounded-2xl border border-gray-200 overflow-hidden 
                    shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* 🖼 Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* 💸 Price badge */}
        <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow">
          ${product.price}
        </span>
      </div>

      {/* 📦 Content */}
      <div className="p-4 flex flex-col gap-2">
        {/* 🏷 Title */}
        <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-indigo-600 transition">
          {product.title}
        </h2>

        {/* ⭐ Rating */}
        <div className="flex items-center gap-1 text-yellow-500 text-xs">
          ⭐⭐⭐⭐☆
          <span className="text-gray-400 ml-1">(120)</span>
        </div>

        {/* 📝 Description */}
        <p className="text-xs text-gray-500 line-clamp-2">
          {product.description}
        </p>

        {/* 🛒 Button */}
        <button
          className="mt-3 w-full py-2 rounded-xl bg-gray-900 text-white text-sm 
                           hover:bg-indigo-600 transition-all duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
