"use client";
import Button from "@/src/components/ui/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  paymentSchema,
  PaymentSchemaType,
} from "@/src/schemas/checkout/paymentSchema";
import Input from "@/src/components/ui/Input";

interface PaymentProps {
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"cart" | "shipping" | "payment" | "confirmation">
  >;
}

export default function Payment({ setCurrentStep }: PaymentProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentSchemaType>({
    resolver: zodResolver(paymentSchema),
    mode: "onChange",
    defaultValues: {
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
    },
  });

  const submitHandler = () => {
    setCurrentStep("confirmation");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="bg-white p-6 rounded-xl shadow-md space-y-4"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Card Number
          </label>
          <Input
            type="text"
            {...register("cardNumber")}
            placeholder="1234567812345678"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          {errors.cardNumber && (
            <p className="text-red-500 text-sm mt-1">
              {errors.cardNumber.message}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cardholder Name
          </label>
          <Input
            type="text"
            {...register("cardName")}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
          {errors.cardName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.cardName.message}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expiry Date
            </label>
            <Input
              type="text"
              {...register("expiryDate")}
              placeholder="MM/YY"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            {errors.expiryDate && (
              <p className="text-red-500 text-sm mt-1">
                {errors.expiryDate.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CVV
            </label>
            <Input
              type="text"
              {...register("cvv")}
              placeholder="123"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            {errors.cvv && (
              <p className="text-red-500 text-sm mt-1">{errors.cvv.message}</p>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setCurrentStep("shipping")}
            className="flex-1"
          >
            Back
          </Button>
          <Button type="submit" className="flex-1">
            Place Order
          </Button>
        </div>
      </form>
    </div>
  );
}
