"use client";

import { Trash2, Plus, Minus } from "lucide-react";
import { useCartStore } from "@/src/store/cartStore";
import { formatPrice } from "@/src/lib/utils";
import Button from "@/src/components/ui/Button";

interface CartProps {
  setCurrentStep: (step: "shipping") => void;
}
export default function Cart({ setCurrentStep }: CartProps) {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 bg-white p-4 rounded-lg shadow-md"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {item.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-600 mt-1">
                {formatPrice(item.price)}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={() =>
                    updateQuantity(item.id, Math.max(1, item.quantity - 1))
                  }
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-col items-end justify-between">
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <p className="font-bold text-lg text-primary-600">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-primary-600">
              {formatPrice(getTotalPrice())}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <Button
          onClick={() => setCurrentStep("shipping")}
          size="lg"
          className="w-full"
        >
          Proceed to Shipping
        </Button>
      </div>
    </div>
  );
}
