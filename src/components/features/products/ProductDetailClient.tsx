"use client";
import { useParams } from "next/navigation";
import { Star, Heart, Share2, Package, Shield, Truck } from "lucide-react";
import { formatPrice } from "@/src/lib/utils";
import { useCartStore } from "@/src/store/cartStore";
import toast from "react-hot-toast";
import useSWR from "swr";
import Navbar from "@/src/components/layout/Navbar";
import Card from "@/src/components/ui/Card";
import dynamic from "next/dynamic";

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const ProductDetailImage = dynamic(() => import("./ProductDetailImage"), {
  ssr: false,
  loading: () => <div className="skeleton-filter-sidebar" />,
});
const AddToCartSection = dynamic(() => import("./AddToCartSection"), {
  ssr: false,
  loading: () => <div className="skeleton-filter-sidebar" />,
});

export default function ProductDetailClient() {
  const params = useParams();
  const addItem = useCartStore((state) => state.addItem);
  const { data, error } = useSWR(`/api/products/${params.id}`, fetcher, {
    refreshInterval: 10000,
  });

  if (!data && !error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600 text-lg">
          Something went wrong. Please try again.
        </p>
      </div>
    );
  }

  if (!data?.product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Product not found
          </h2>
          <p className="text-gray-600">
            The product you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  const gradients = [
    "from-blue-400 to-purple-500",
    "from-pink-400 to-red-500",
    "from-green-400 to-blue-500",
    "from-yellow-400 to-orange-500",
    "from-indigo-400 to-purple-500",
  ];
  const gradient = gradients[data.product.id % gradients.length];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card className="overflow-hidden mb-4">
                <ProductDetailImage
                  image={data.product.image}
                  name={data.product.name}
                  gradient={gradient}
                />
              </Card>
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 text-center hover">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <p className="text-sm font-medium text-gray-900">
                    Free Shipping
                  </p>
                </Card>
                <Card className="p-4 text-center hover">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <p className="text-sm font-medium text-gray-900">
                    2 Year Warranty
                  </p>
                </Card>
                <Card className="p-4 text-center hover">
                  <Package className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <p className="text-sm font-medium text-gray-900">
                    Easy Returns
                  </p>
                </Card>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-4">
                {data.product.category && (
                  <span className="inline-block bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {data.product.category}
                  </span>
                )}
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {data.product.name}
              </h1>
              {data.product.rating && (
                <div className="flex items-center mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < data.product.rating!
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">
                    {data.product.rating.toFixed(1)} out of 5
                  </span>
                </div>
              )}
              <div className="mb-6">
                <span className="text-5xl font-bold text-primary-600">
                  {formatPrice(data.product.price)}
                </span>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {data.product.description}
              </p>
              {data.product.stock !== undefined && (
                <div className="mb-6">
                  {data.product.stock > 0 ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-green-700 font-semibold">
                        In Stock ({data.product.stock} available)
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-red-700 font-semibold">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
              )}
              <AddToCartSection
                stock={data.product.stock}
                onAddToCart={(qty) => {
                  for (let i = 0; i < qty; i++) addItem(data.product);
                  toast.success(`Added ${qty} item(s) to cart!`);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
