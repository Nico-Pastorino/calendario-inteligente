import type { CalendarEvent, EventInput } from "@/types/domain";
import { demoEvents } from "@/lib/data/demo";
import { createServerSupabase } from "@/lib/supabase/server";

type EventRow = {
  id: string;
  title: string;
  date: string;
  start_time: string;
  end_time: string;
  location: string | null;
  description: string | null;
  category: string | null;
  color: string | null;
  created_at: string;
  updated_at: string;
};

export async function getEvents(): Promise<CalendarEvent[]> {
  const supabase = createServerSupabase();

  if (!supabase) {
    return demoEvents;
  }

  const { data, error } = await supabase.from("events").select("*").order("date", { ascending: true }).order("start_time");

  if (error) {
    console.error("[events] using demo data", error.message);
    return demoEvents;
  }

  return (data as EventRow[]).map(mapEventRow);
}

export async function createEvent(input: EventInput) {
  const supabase = createServerSupabase();

  if (!supabase) {
    return { id: crypto.randomUUID(), ...input };
  }

  const { data, error } = await supabase.from("events").insert(toEventRow(input)).select("*").single();

  if (error) {
    throw new Error(error.message);
  }

  return mapEventRow(data as EventRow);
}

export async function updateEvent(id: string, input: EventInput) {
  const supabase = createServerSupabase();

  if (!supabase) {
    return { id, ...input };
  }

  const { data, error } = await supabase
    .from("events")
    .update({ ...toEventRow(input), updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapEventRow(data as EventRow);
}

export async function deleteEvent(id: string) {
  const supabase = createServerSupabase();

  if (!supabase) {
    return;
  }

  const { error } = await supabase.from("events").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

function mapEventRow(row: EventRow): CalendarEvent {
  return {
    id: row.id,
    title: row.title,
    date: row.date,
    startTime: row.start_time.slice(0, 5),
    endTime: row.end_time.slice(0, 5),
    location: row.location ?? "",
    description: row.description ?? "",
    category: row.category ?? "",
    color: row.color ?? "#2563eb",
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toEventRow(input: EventInput) {
  return {
    title: input.title,
    date: input.date,
    start_time: input.startTime,
    end_time: input.endTime,
    location: input.location,
    description: input.description,
    category: input.category,
    color: input.color
  };
}
