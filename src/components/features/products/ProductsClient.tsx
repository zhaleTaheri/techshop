"use client";
import { useState, useEffect } from "react";
import { Product } from "@/src/types";
import dynamic from "next/dynamic";
import Navbar from "@/src/components/layout/Navbar";

const ProductCard = dynamic(
  () => import("@/src/components/features/products/ProductCard"),
  {
    ssr: false,
    loading: () => <div className="skeleton-product-card" />,
  }
);
const SearchBar = dynamic(
  () => import("@/src/components/features/products/SearchBar"),
  {
    ssr: false,
    loading: () => <div className="skeleton-search-bar" />,
  }
);
const FilterSidebar = dynamic(
  () => import("@/src/components/features/products/FilterSidebar"),
  {
    ssr: false,
    loading: () => <div className="skeleton-filter-sidebar" />,
  }
);

export default function ProductsClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "all",
    sortBy: "name",
    minPrice: 0,
    maxPrice: 1000,
  });

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, filters]);

  const fetchProducts = async () => {
    setLoading(true);
    const params = new URLSearchParams({
      search: searchQuery,
      category: filters.category,
      sortBy: filters.sortBy,
      maxPrice: filters.maxPrice.toString(),
    });

    const res = await fetch(`/api/products?${params}`, {
      next: { revalidate: 5000 },
    });
    const data = await res.json();
    setProducts(data.products);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Discover Amazing Products
          </h1>
          <p className="text-gray-600 mb-6">
            Find the perfect tech for your needs
          </p>
          <div className="flex justify-center">
            <SearchBar onSearch={setSearchQuery} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <FilterSidebar onFilterChange={setFilters} />
          </aside>
          <main className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl shadow-sm p-6 animate-pulse"
                  >
                    <div className="bg-gray-200 h-64 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your filters or search terms
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
