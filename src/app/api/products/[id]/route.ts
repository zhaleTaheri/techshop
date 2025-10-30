import { NextRequest, NextResponse } from "next/server";
import productsData from "@/src/lib/data/products.json";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idParam } = await params;
  const id = Number(idParam);

  const product = productsData.products.find((p) => p.id === id);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const enhancedProduct = {
    ...product,
    image: null,
    category: product.category || "Electronics",
    rating: Number((Math.random() * 2 + 3).toFixed(1)),
    stock: Math.floor(Math.random() * 50) + 1,
    reviews: Math.floor(Math.random() * 500) + 10,
  };

  await new Promise((resolve) => setTimeout(resolve, 200));

  return NextResponse.json({ product: enhancedProduct });
}
