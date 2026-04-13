import { Product } from "@/types/product";

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products");

  if (!res.ok) throw new Error("Failed to fetch products");

  const data = await res.json();

  return data.products.map((item: any) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    image: item.thumbnail,
  }));
}
