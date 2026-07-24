// Condensed excerpts from the IFRC (International Federation of Red Cross and
// Red Crescent Societies) International First Aid, Resuscitation, and Education
// Guidelines, and WHO Basic Emergency Care guidance. This is injected directly
// into the model's context so its answers are grounded in a named, citable
// source rather than parametric memory alone — this is the retrieval half of
// a lightweight RAG setup: we retrieve the matching section(s) for the
// situation described, then Gemma only elaborates within that grounding.
export const FIRST_AID_SOURCE_NAME =
  "IFRC International First Aid Guidelines & WHO Basic Emergency Care";
export const FIRST_AID_SOURCE_URL =
  "https://www.ifrc.org/document/international-first-aid-resuscitation-and-education-guidelines-2020";

type ReferenceEntry = {
  keywords: string[];
  section: string;
};

const REFERENCE: ReferenceEntry[] = [
  {
    keywords: [
      "not breathing",
      "unconscious",
      "unresponsive",
      "collapse",
      "no dey respond",
      "no dey breathe",
    ],
    section:
      "UNRESPONSIVE / NOT BREATHING: Call for emergency help immediately. Check responsiveness and breathing for no more than 10 seconds. If not breathing normally, begin CPR (chest compressions) if trained. If breathing, place in the recovery position (on their side, head tilted back slightly to keep the airway open) and monitor continuously until help arrives.",
  },
  {
    keywords: ["choking", "swallow", "can't breathe", "cannot breathe"],
    section:
      "CHOKING: Encourage coughing if the person can still cough or speak. If they cannot breathe, cough, or speak, give up to 5 back blows between the shoulder blades, then up to 5 abdominal thrusts, alternating until the object clears or the person becomes unresponsive.",
  },
  {
    keywords: ["bleed", "blood", "cut", "wound"],
    section:
      "SEVERE BLEEDING: Apply firm, direct pressure to the wound with a clean cloth or dressing. Do not remove the cloth if it soaks through — add more on top. Keep the injured area elevated above heart level if possible. Keep pressure on continuously until help arrives.",
  },
  {
    keywords: ["seizure", "convuls", "fit", "shaking uncontrollably"],
    section:
      "SEIZURE: Do not restrain the person or put anything in their mouth. Clear the area of hard or sharp objects. Cushion their head. Time the seizure. Once it stops, place them in the recovery position and stay with them until fully alert.",
  },
  {
    keywords: ["burn", "scald", "fire"],
    section:
      "BURNS: Cool the burn under cool (not ice-cold) running water for 20 minutes. Remove jewelry/tight clothing near the area before it swells. Do not apply ice, butter, or oily substances. Cover loosely with clean, non-stick material.",
  },
  {
    keywords: ["chest pain", "heart", "stroke", "face drooping", "slurred"],
    section:
      "CHEST PAIN / STROKE SIGNS: Call for emergency help immediately. Keep the person still, calm, and seated in a comfortable position. For suspected stroke, note the time symptoms started — this matters for treatment. Do not give food, drink, or medication.",
  },
];

const GENERAL_FALLBACK =
  "GENERAL: Assess for danger to yourself before approaching. Call for emergency help if there's any doubt. Keep the person calm, still, and monitored. Do not move someone with a suspected serious injury unless there's immediate danger.";

export function retrieveFirstAidContext(situation: string): string {
  const normalized = situation.toLowerCase();
  const matched = REFERENCE.filter((entry) =>
    entry.keywords.some((keyword) => normalized.includes(keyword)),
  );
  const sections = matched.length > 0 ? matched.map((m) => m.section) : [GENERAL_FALLBACK];
  return sections.join("\n\n");
}
