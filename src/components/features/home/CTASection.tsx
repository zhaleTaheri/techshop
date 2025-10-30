"use client";
import Button from "@/src/components/ui/Button";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 bg-primary-600 text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
        <p className="text-xl mb-8 text-primary-100">
          Join thousands of happy customers today
        </p>
        <Link href="/shop/products">
          <Button
            size="lg"
            className="bg-white text-primary-600 hover:bg-gray-100"
          >
            Browse Products
          </Button>
        </Link>
      </div>
    </section>
  );
}
