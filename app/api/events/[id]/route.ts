import { NextResponse } from "next/server";
import { deleteEvent, updateEvent } from "@/lib/services/events";
import { eventSchema } from "@/lib/validation/events";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parsed = eventSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos", details: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const event = await updateEvent(id, parsed.data);
    return NextResponse.json({ event });
  } catch (error) {
    console.error("[api/events] update failed", error);
    return NextResponse.json({ error: "No se pudo actualizar el evento" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    await deleteEvent(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/events] delete failed", error);
    return NextResponse.json({ error: "No se pudo eliminar el evento" }, { status: 500 });
  }
}
