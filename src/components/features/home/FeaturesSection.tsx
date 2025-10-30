"use client";
import { Zap, Shield, Truck } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Why Choose TechShop?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <Zap className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Get your products delivered within 2-3 business days with free
              shipping on orders over $50
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Secure Payment
            </h3>
            <p className="text-gray-600">
              Your payment information is encrypted and secure with
              industry-standard protection
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Truck className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">
              Easy Returns
            </h3>
            <p className="text-gray-600">
              Not satisfied? Return any product within 30 days for a full
              refund, no questions asked
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
