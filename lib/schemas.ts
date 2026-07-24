import { z } from "zod";

export const FirstAidRequestSchema = z.object({
  situation: z.string().min(3).max(1000),
});
export type FirstAidRequest = z.infer<typeof FirstAidRequestSchema>;

export const FirstAidResultSchema = z.object({
  danger_level: z.enum(["call_emergency_now", "urgent", "monitor"]),
  summary: z.string(),
  steps: z.array(z.string()).min(1).max(8),
});
export type FirstAidResult = z.infer<typeof FirstAidResultSchema>;

export type FirstAidApiResponse = FirstAidResult & {
  source_name: string;
  source_url: string;
};

export const FoodSnapRequestSchema = z.object({
  imageBase64: z.string().min(100),
});
export type FoodSnapRequest = z.infer<typeof FoodSnapRequestSchema>;

export const FoodSnapResultSchema = z.object({
  food_name: z.string(),
  estimated_calories: z.number(),
  notes: z.string(),
  swap_suggestion: z.string(),
  swap_cost_delta: z.string(),
});
export type FoodSnapResult = z.infer<typeof FoodSnapResultSchema>;
