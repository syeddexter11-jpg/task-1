import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/types/product";

interface ProductState {
  products: Product[];
  filtered: Product[];
  loading: boolean;
  error: string;
  search: string;
  sort: string;
}

const initialState: ProductState = {
  products: [],
  filtered: [],
  loading: false,
  error: "",
  search: "",
  sort: "",
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setLoading: (state) => {
      state.loading = true;
      state.error = "";
    },

    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
      state.filtered = action.payload;
      state.loading = false;
    },

    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },

    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },

    setSort: (state, action: PayloadAction<string>) => {
      state.sort = action.payload;
    },

    applyFilters: (state) => {
      let result = [...state.products]; // ✅ prevent mutation

      // 🔍 Search
      result = result.filter((p) =>
        p.title.toLowerCase().includes(state.search.toLowerCase()),
      );

      // 🔽 Sort
      if (state.sort === "price-low") {
        result.sort((a, b) => a.price - b.price);
      } else if (state.sort === "price-high") {
        result.sort((a, b) => b.price - a.price);
      } else if (state.sort === "name") {
        result.sort((a, b) => a.title.localeCompare(b.title));
      }

      state.filtered = result;
    },
  },
});

export const {
  setLoading,
  setProducts,
  setError,
  setSearch,
  setSort,
  applyFilters,
} = productSlice.actions;

export default productSlice.reducer;
