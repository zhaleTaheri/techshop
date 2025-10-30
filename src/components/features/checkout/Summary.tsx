"use client";
import { formatPrice } from "@/src/lib/utils";
import { useCartStore } from "@/src/store/cartStore";

export default function Summary() {
  const { getTotalPrice } = useCartStore();
  return (
    <div className="lg:col-span-1">
      <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
        <h3 className="text-xl font-bold mb-4">Order Summary</h3>
        <div className="space-y-3 mb-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">
              {formatPrice(getTotalPrice())}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping</span>
            <span className="font-semibold text-green-600">Free</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax</span>
            <span className="font-semibold">
              {formatPrice(getTotalPrice() * 0.1)}
            </span>
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                {formatPrice(getTotalPrice() * 1.1)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
