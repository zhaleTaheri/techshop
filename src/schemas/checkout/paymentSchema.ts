import * as z from "zod";

export const paymentSchema = z.object({
  cardNumber: z
    .string()
    .min(16, "Card number must be 16 digits")
    .regex(/^\d{16}$/, "Card number must contain only digits"),
  cardName: z.string().min(3, "Cardholder name is required"),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry date must be in MM/YY format"),
  cvv: z
    .string()
    .min(3, "CVV must be 3 digits")
    .max(4, "CVV must be max 4 digits")
    .regex(/^\d+$/, "CVV must contain only digits"),
});

export type PaymentSchemaType = z.infer<typeof paymentSchema>;
