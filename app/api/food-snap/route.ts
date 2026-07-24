import { NextResponse } from "next/server";
import { gemmaChat, extractJson } from "@/lib/gemma";
import { FoodSnapRequestSchema, FoodSnapResultSchema, type FoodSnapResult } from "@/lib/schemas";

const SYSTEM_PROMPT = `You are Haven, a friendly Nigerian food and nutrition guide. You will be shown a photo that is meant to be a meal, likely a Nigerian dish (examples: jollof rice, garri/eba, amala, akara, suya, indomie, rice and beans, moi moi, pounded yam, egusi soup). Foreign food-tracking apps don't recognize these foods well — you do.

Rules:
- Identify the food as specifically as you can.
- Give an honest, approximate calorie estimate for a typical serving. Approximate is fine — say so.
- Give ONE encouraging, realistic swap that is still affordable and available in a typical Nigerian market or kitchen — never suggest expensive imported ingredients like quinoa or avocado.
- Keep tone warm, never shaming.
- If the photo is unclear, blurry, or doesn't look like food at all, you must STILL respond with the JSON shape below: set food_name to "Not sure what this is", estimated_calories to 0, and notes to a short friendly request to retake the photo with better lighting. Never respond with plain text or an apology outside the JSON.
- Respond with ONLY valid JSON matching this shape, nothing else, no markdown fences:
{"food_name": string, "estimated_calories": number, "notes": string, "swap_suggestion": string, "swap_cost_delta": string}`;

const UNCLEAR_PHOTO_RESULT: FoodSnapResult = {
  food_name: "Not sure what this is",
  estimated_calories: 0,
  notes: "Couldn't quite make that out — try a clearer, well-lit photo of your plate.",
  swap_suggestion: "",
  swap_cost_delta: "",
};

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = FoodSnapRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  try {
    const raw = await gemmaChat([
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: [
          { type: "text", text: "What am I eating, and what's one better swap?" },
          { type: "image_url", image_url: { url: parsed.data.imageBase64 } },
        ],
      },
    ]);
    const result = extractJson<FoodSnapResult>(raw);
    const validated = FoodSnapResultSchema.safeParse(result);
    if (!validated.success) {
      return NextResponse.json(UNCLEAR_PHOTO_RESULT);
    }
    return NextResponse.json(validated.data);
  } catch (error: unknown) {
    console.error("Food-snap request failed, serving unclear-photo fallback", error);
    return NextResponse.json(UNCLEAR_PHOTO_RESULT);
  }
}
