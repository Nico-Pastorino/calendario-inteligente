import { NextResponse } from "next/server";
import { createEvent, getEvents } from "@/lib/services/events";
import { eventSchema } from "@/lib/validation/events";

export async function GET() {
  const events = await getEvents();
  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  const parsed = eventSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos", details: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const event = await createEvent(parsed.data);
    return NextResponse.json({ event });
  } catch (error) {
    console.error("[api/events] create failed", error);
    return NextResponse.json({ error: "No se pudo guardar el evento" }, { status: 500 });
  }
}
