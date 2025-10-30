import * as z from "zod";

export const shippingSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  zipCode: z.string().regex(/^\d{5}$/, "ZIP Code must be exactly 5 digits"),
  phone: z
    .string()
    .regex(/^\d{10,11}$/, "Phone number must be 10 or 11 digits"),
});

export type ShippingFormData = z.infer<typeof shippingSchema>;
