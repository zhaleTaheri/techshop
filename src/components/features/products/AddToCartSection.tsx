"use client";
import { useState } from "react";
import Button from "@/src/components/ui/Button";
import { ShoppingCart } from "lucide-react";

interface AddToCartSectionProps {
  stock: number;
  onAddToCart: (quantity: number) => void;
}

export default function AddToCartSection({
  stock,
  onAddToCart,
}: AddToCartSectionProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quantity
        </label>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-12 h-12 rounded-lg border-2 border-gray-300 hover:border-primary-500 transition-colors font-bold text-xl"
          >
            −
          </button>
          <span className="text-2xl font-bold w-12 text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-12 h-12 rounded-lg border-2 border-gray-300 hover:border-primary-500 transition-colors font-bold text-xl"
          >
            +
          </button>
        </div>
      </div>
      <Button
        onClick={() => onAddToCart(quantity)}
        disabled={!stock || stock === 0}
        size="lg"
        className="w-full"
      >
        <ShoppingCart className="w-5 h-5 mr-2" />
        Add to Cart
      </Button>
    </div>
  );
}
