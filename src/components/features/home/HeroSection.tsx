"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import Button from "@/src/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white py-24">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-6xl font-bold mb-6 animate-fade-in">
          Welcome to TechShop
        </h1>
        <p className="text-2xl mb-8 text-primary-100">
          Discover Amazing Tech Products at Great Prices
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/shop/products">
            <Button
              size="lg"
              className="bg-white text-primary-600 hover:bg-gray-100"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Start Shopping
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Create Account
            </Button>
          </Link>
        </div>
      </div>
      <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl"></div>
    </section>
  );
}
