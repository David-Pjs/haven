import { NextResponse } from "next/server";
import { gemmaChat, extractJson } from "@/lib/gemma";
import { FirstAidRequestSchema, FirstAidResultSchema, type FirstAidResult } from "@/lib/schemas";
import {
  retrieveFirstAidContext,
  FIRST_AID_SOURCE_NAME,
  FIRST_AID_SOURCE_URL,
} from "@/lib/first-aid-reference";

function buildSystemPrompt(referenceContext: string): string {
  return `You are Haven, an offline first-aid guide. Someone is describing an emergency in real time, possibly in Nigerian Pidgin English. You are not a doctor and cannot diagnose.

Base your steps STRICTLY on the following reference material (from ${FIRST_AID_SOURCE_NAME}). Do not add steps that aren't grounded in it. Simplify the language, but do not invent new medical actions:

"""
${referenceContext}
"""

Rules:
- If there is any sign of life-threatening danger (unconsciousness, not breathing, severe bleeding, choking, seizure, chest pain, stroke signs), set danger_level to "call_emergency_now" and make the first step "Call emergency services now" or "Get someone to call for help immediately".
- If it sounds serious but not immediately life-threatening, use "urgent".
- Otherwise use "monitor".
- Give at most 6 short, concrete, physically actionable steps in plain language. No jargon.
- Never invent a diagnosis. Never suggest medication or dosages.
- Respond with ONLY valid JSON matching this shape, nothing else:
{"danger_level": "call_emergency_now" | "urgent" | "monitor", "summary": string, "steps": string[]}`;
}

// Deterministic safety net: the model can only escalate caution, never downgrade
// away from it. If any of these appear, danger_level is forced to the highest
// level regardless of what Gemma classified it as.
const RED_FLAG_KEYWORDS = [
  "not breathing",
  "no breathe",
  "not respond",
  "no dey respond",
  "unconscious",
  "unresponsive",
  "collapse",
  "seizure",
  "convuls",
  "choking",
  "chest pain",
  "severe bleed",
  "bleeding heavily",
  "blood everywhere",
  "stroke",
  "can't breathe",
  "cannot breathe",
  "no dey breathe",
  "overdose",
  "drowning",
];

function containsRedFlag(text: string): boolean {
  const normalized = text.toLowerCase();
  return RED_FLAG_KEYWORDS.some((flag) => normalized.includes(flag));
}

function enforceSafetyFloor(result: FirstAidResult, situation: string): FirstAidResult {
  if (result.danger_level === "call_emergency_now" || !containsRedFlag(situation)) {
    return result;
  }
  return {
    ...result,
    danger_level: "call_emergency_now",
    steps: ["Call emergency services now, or get someone nearby to call.", ...result.steps],
  };
}

const SAFE_FALLBACK: FirstAidResult = {
  danger_level: "call_emergency_now",
  summary: "We couldn't process the details, but don't wait — get help now.",
  steps: [
    "Call emergency services now, or get someone nearby to call.",
    "Stay with the person. Don't leave them alone.",
    "If they're not breathing normally, begin CPR if you're trained.",
    "If there's bleeding, apply firm direct pressure with cloth.",
    "Keep them still and calm until help arrives.",
  ],
};

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = FirstAidRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const citation = { source_name: FIRST_AID_SOURCE_NAME, source_url: FIRST_AID_SOURCE_URL };

  try {
    const referenceContext = retrieveFirstAidContext(parsed.data.situation);
    const raw = await gemmaChat(
      [
        { role: "system", content: buildSystemPrompt(referenceContext) },
        { role: "user", content: parsed.data.situation },
      ],
      { temperature: 0.2 },
    );
    const result = extractJson<FirstAidResult>(raw);
    const validated = FirstAidResultSchema.safeParse(result);
    if (!validated.success) {
      return NextResponse.json({ ...SAFE_FALLBACK, ...citation });
    }
    return NextResponse.json({
      ...enforceSafetyFloor(validated.data, parsed.data.situation),
      ...citation,
    });
  } catch (error: unknown) {
    console.error("First-aid request failed, serving safe fallback", error);
    return NextResponse.json({ ...SAFE_FALLBACK, ...citation });
  }
}
