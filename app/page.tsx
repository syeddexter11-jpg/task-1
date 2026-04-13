"use client";

import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

import { RootState } from "@/store/store";
import { setSearch, setSort, applyFilters } from "@/store/productSlice";

import { useProducts } from "@/hooks/useProducts";

import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import SortDropdown from "@/components/SortDropdown";
import Pagination from "@/components/Pagination";
import Loader from "@/components/Loader";
import ErrorState from "@/components/ErrorState";

export default function Home() {
  const dispatch = useDispatch();

  const { filtered, loading, error } = useSelector(
    (state: RootState) => state.products,
  );

  useProducts();

  // ✅ Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // ✅ Pagination logic
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginatedProducts = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // 🔍 Search
  const handleSearch = (value: string) => {
    dispatch(setSearch(value));
    dispatch(applyFilters());
    setCurrentPage(1); // ✅ reset page
  };

  // 🔽 Sort
  const handleSort = (value: string) => {
    dispatch(setSort(value));
    dispatch(applyFilters());
    setCurrentPage(1); // ✅ reset page
  };

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} />;

  return (
    <>
      {/* 🔍 Search + Sort */}
      <div className="flex flex-col md:flex-row md:items-center mb-6 gap-4">
        <div className="w-full md:w-1/3">
          <SearchBar onChange={handleSearch} />
        </div>

        <div className="w-full md:ml-auto md:flex md:justify-end">
          <SortDropdown onChange={handleSort} />
        </div>
      </div>

      {/* 🧾 Products */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">No products found</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {paginatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {/* 🔢 Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </>
  );
}
