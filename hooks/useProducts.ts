import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchProducts } from "@/lib/productApi";
import { setLoading, setProducts, setError } from "@/store/productSlice";

export function useProducts() {
  const dispatch = useDispatch();

  useEffect(() => {
    async function load() {
      try {
        dispatch(setLoading());
        const data = await fetchProducts();
        dispatch(setProducts(data));
      } catch {
        dispatch(setError("Failed to fetch products"));
      }
    }

    load();
  }, [dispatch]);
}
