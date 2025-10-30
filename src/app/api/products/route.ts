import { NextRequest, NextResponse } from "next/server";
import productsData from "@/src/lib/data/products.json";

function enhanceProducts() {
  const categories = [
    "Electronics",
    "Audio",
    "Gaming",
    "Smart Home",
    "Accessories",
  ];

  return productsData.products.map((product) => ({
    ...product,
    image: null,
    category: categories[Math.floor(Math.random() * categories.length)],
    rating: Number((Math.random() * 2 + 3).toFixed(1)),
    stock: Math.floor(Math.random() * 50) + 1,
  }));
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get("search")?.toLowerCase() || "";
  const category = searchParams.get("category")?.toLowerCase() || "all";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || Infinity;
  const sortBy = searchParams.get("sortBy") || "name";

  let products = enhanceProducts();

  products = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);
    const matchesCategory =
      category === "all" || product.category.toLowerCase() === category;
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  products.sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      default:
        return a.name.localeCompare(b.name);
    }
  });

  await new Promise((resolve) => setTimeout(resolve, 300));
  return NextResponse.json({
    products,
    total: products.length,
  });
}
