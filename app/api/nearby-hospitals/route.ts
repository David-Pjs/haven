import { NextResponse } from "next/server";
import { z } from "zod";

const RequestSchema = z.object({
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
});

type Hospital = {
  name: string;
  lat: number;
  lon: number;
  distanceKm: number;
};

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { lat, lon } = parsed.data;

  const query = `[out:json][timeout:10];(node["amenity"="hospital"](around:6000,${lat},${lon});way["amenity"="hospital"](around:6000,${lat},${lon}););out center 8;`;

  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        Accept: "application/json",
        "User-Agent": "haven-hackathon-app/1.0",
      },
      body: query,
    });

    if (!response.ok) {
      throw new Error(`Overpass request failed: ${response.status}`);
    }

    const data = await response.json();
    const hospitals: Hospital[] = (data.elements ?? [])
      .map((el: Record<string, unknown>) => {
        const elLat = (el.lat as number) ?? (el.center as { lat: number } | undefined)?.lat;
        const elLon = (el.lon as number) ?? (el.center as { lon: number } | undefined)?.lon;
        const tags = el.tags as Record<string, string> | undefined;
        if (!elLat || !elLon || !tags?.name) return null;
        return {
          name: tags.name,
          lat: elLat,
          lon: elLon,
          distanceKm: Math.round(haversineKm(lat, lon, elLat, elLon) * 10) / 10,
        };
      })
      .filter((h: Hospital | null): h is Hospital => h !== null)
      .sort((a: Hospital, b: Hospital) => a.distanceKm - b.distanceKm)
      .slice(0, 5);

    return NextResponse.json({ hospitals });
  } catch (error: unknown) {
    console.error("Nearby hospitals lookup failed", error);
    return NextResponse.json({ hospitals: [] });
  }
}
