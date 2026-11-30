import { z } from "zod";

export const checkoutItemSchema = z.object({
  productId: z.string().trim().min(1),
  quantity: z.coerce.number().int().min(1).max(50),
});

export const createOrderSchema = z.object({
  addressId: z.string().trim().min(1, "Delivery address is required"),
  paymentMethod: z.enum(["MPESA", "CARD"]),
  paymentRef: z.string().trim().min(1).max(120).optional(),
  items: z.array(checkoutItemSchema).min(1, "Cart cannot be empty"),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
