"use client"; // Client component kyunki hooks use ho rahe hain

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dashboard() {
  // Product interface define karenge
  interface Product {
    id: number;
    title: string;
    category: string;
    price: number;
    description: string;
    image: string;
  }

  // Products ko store karne ke liye state with type Product[]
  const [data, setData] = useState<Product[]>([]);

  // URL se ?category=... param read karne ke liye
  const searchParams = useSearchParams();
  const filter = searchParams.get("category") || "";

  // Navigation ke liye
  const router = useRouter();

  // Jab filter change ho to data dubara fetch hoga
  useEffect(() => {
    async function load() {
      try {
        // Server-side API ko call karna
        const res = await fetch(`/api/products?category=${encodeURIComponent(filter)}`, {
          cache: "no-store", // Fresh data
        });

        if (!res.ok) throw new Error("Failed to fetch data");

        const json: Product[] = await res.json();
        setData(json); // State update → UI render
      } catch (error) {
        console.error("Error fetching products:", error);
        setData([]); // Error me empty array show kare
      }
    }

    load();
  }, [filter]); // Depend: filter change = new API call

  return (
    <div>
      {/* --- FILTER BUTTONS --- */}
      <button onClick={() => router.push("?category=jewelery")}>
        Jewelery
      </button>
      <button onClick={() => router.push(`?category=${encodeURIComponent("men's clothing")}`)}>
        Men’s Clothing
      </button>
      <button onClick={() => router.push("?category=electronics")}>
        Electronics
      </button>
      <button onClick={() => router.push("?category=")}>
        All Products
      </button>

      {/* --- SHOW PRODUCTS --- */}
      {data.map((item: Product) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.category}</p>
        </div>
      ))}
    </div>
  );
}
    