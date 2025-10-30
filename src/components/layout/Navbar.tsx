"use client";

import Link from "next/link";
import { ShoppingCart, User, Menu, X, LogOut } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useCartStore } from "@/src/store/cartStore";
import Button from "../ui/Button";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const [isClient, setIsClient] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const { clearCart } = useCartStore();
  const { status } = useSession();
  const handleLogout = useCallback(async () => {
    clearCart();
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
  }, [clearCart]);

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="ml-2 text-xl font-bold text-gray-900">
              TechShop
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/shop/products"
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Products
            </Link>
            <div className="text-gray-400 transition-colors font-medium">
              About
            </div>
            <div className="text-gray-400 transition-colors font-medium">
              Contact
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {status === "authenticated" ? (
              <Button
                variant="ghost"
                onClick={handleLogout}
                className=" hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="w-5 h-5 mr-2" />
              </Button>
            ) : (
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            )}

            <Link href="/shop/checkout" className="relative">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="w-5 h-5" />
                {isClient && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/shop/Products"
              className="block text-gray-700 hover:text-primary-600 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <div
              className="block text-gray-400 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </div>
            <div
              className="block text-gray-400 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
