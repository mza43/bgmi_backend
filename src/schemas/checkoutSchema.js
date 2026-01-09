const { z } = require("zod");

const itemSchema = z.object({
  sku: z.string(),
  qty: z.number().int().positive().optional(),
});

exports.createOrderSchema = z.object({
  items: z.array(itemSchema).min(1),
  currency: z.string().optional(),
});
