"use client";

import { useState } from "react";
import { CheckCircle, CreditCard, MapPin, Package } from "lucide-react";
import dynamic from "next/dynamic";
import Navbar from "@/src/components/layout/Navbar";

type Step = "cart" | "shipping" | "payment" | "confirmation";
const Cart = dynamic(() => import("./Cart"), {
  ssr: false,
  loading: () => <span>Loading...</span>,
});
const Shipping = dynamic(() => import("./Shipping"), {
  ssr: false,
  loading: () => <span>Loading...</span>,
});
const Payment = dynamic(() => import("./Payment"), {
  ssr: false,
  loading: () => <span>Loading...</span>,
});
const Confirmation = dynamic(() => import("./Confirmation"), {
  ssr: false,
  loading: () => <span>Loading...</span>,
});
const Summary = dynamic(() => import("./Summary"), {
  ssr: false,
  loading: () => <span>Loading...</span>,
});
export default function CheckoutClient() {
  const [currentStep, setCurrentStep] = useState<Step>("cart");

  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    address: "",
    city: "",
    zipCode: "",
    phone: "",
  });

  const steps = [
    { id: "cart", label: "Cart", icon: Package },
    { id: "shipping", label: "Shipping", icon: MapPin },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "confirmation", label: "Confirmation", icon: CheckCircle },
  ];

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted =
                steps.findIndex((s) => s.id === currentStep) > index;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`
                    w-12 h-12 rounded-full flex items-center justify-center
                    ${isActive ? "bg-primary-600 text-white" : ""}
                    ${isCompleted ? "bg-green-500 text-white" : ""}
                    ${
                      !isActive && !isCompleted
                        ? "bg-gray-200 text-gray-500"
                        : ""
                    }
                  `}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm mt-2 font-medium">
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 ${
                        isCompleted ? "bg-green-500" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {currentStep === "cart" && <Cart setCurrentStep={setCurrentStep} />}
            {currentStep === "shipping" && (
              <Shipping
                shippingInfo={shippingInfo}
                setShippingInfo={setShippingInfo}
                setCurrentStep={setCurrentStep}
              />
            )}
            {currentStep === "payment" && (
              <Payment setCurrentStep={setCurrentStep} />
            )}

            {currentStep === "confirmation" && <Confirmation />}
          </div>
          <Summary />
        </div>
      </div>
    </>
  );
}
