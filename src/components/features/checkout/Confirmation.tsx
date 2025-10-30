"use client";
import Button from "@/src/components/ui/Button";
import { useCartStore } from "@/src/store/cartStore";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { toast } from "react-hot-toast";

export default function Confirmation() {
  const router = useRouter();
  const { clearCart } = useCartStore();

  const handleConfirm = useCallback(() => {
    clearCart();
    toast.success("Order confirmed successfully!");
    setTimeout(() => {
      router.push("/");
    }, 1000);
  }, [clearCart, router]);

  return (
    <div className="text-center py-12">
      <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-4" />
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        Order Confirmed!
      </h2>
      <p className="text-gray-600 mb-6">Thank you for your purchase</p>
      <Button onClick={handleConfirm}>Continue Shopping</Button>
    </div>
  );
}
