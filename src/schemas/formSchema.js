const { z } = require("zod");

exports.formSchema = z.object({
  userId: z.string().optional(),
  gender: z.string().optional(),
  fatScale: z.number().optional(),
  bmi: z.number().optional(),
  calorie: z.number().optional(),
  water: z.number().optional(),
  weightLoss: z.number().optional(),
  days: z.number().optional(),
});
