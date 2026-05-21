"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, Loader2, Save } from "lucide-react";
import type { CalendarEvent, EventInput } from "@/types/domain";
import { defaultEventColors } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

const emptyEvent: EventInput = {
  title: "",
  date: "",
  startTime: "19:00",
  endTime: "20:30",
  location: "",
  description: "",
  category: "",
  color: "#2563eb"
};

export function EventForm({
  event,
  selectedDate,
  onSaved,
  onCancel
}: {
  event?: CalendarEvent | null;
  selectedDate?: string;
  onSaved: (event: CalendarEvent) => void;
  onCancel?: () => void;
}) {
  const [form, setForm] = useState<EventInput>(emptyEvent);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title,
        date: event.date,
        startTime: event.startTime,
        endTime: event.endTime,
        location: event.location,
        description: event.description,
        category: event.category,
        color: event.color
      });
      return;
    }

    setForm({ ...emptyEvent, date: selectedDate ?? "" });
  }, [event, selectedDate]);

  async function onSubmit(submitEvent: React.FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault();
    setSaving(true);
    setError("");

    const response = await fetch(event ? `/api/events/${event.id}` : "/api/events", {
      method: event ? "PUT" : "POST",
      body: JSON.stringify(form),
      headers: { "content-type": "application/json" }
    });

    const payload = await response.json();
    setSaving(false);

    if (!response.ok) {
      setError(payload.error ?? "No se pudo guardar el evento.");
      return;
    }

    onSaved(payload.event);
    if (!event) {
      setForm({ ...emptyEvent, date: selectedDate ?? "" });
    }
  }

  return (
    <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="grid size-11 place-items-center rounded-2xl bg-blue-50 text-brand">
          <CalendarPlus />
        </div>
        <div>
          <h2 className="text-lg font-black text-ink">{event ? "Editar evento" : "Nuevo evento"}</h2>
          <p className="text-sm text-slate-500">Solo los datos necesarios para organizar la fecha.</p>
        </div>
      </div>
      <form className="mt-5 grid gap-4" onSubmit={onSubmit}>
        <label className="grid gap-1.5 text-sm font-bold text-ink">
          Nombre del evento
          <input
            required
            className="rounded-2xl border-line bg-mist"
            placeholder="Ej: Cena mensual"
            value={form.title}
            onChange={(input) => setForm({ ...form, title: input.target.value })}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="grid gap-1.5 text-sm font-bold text-ink">
            Fecha
            <input
              required
              type="date"
              className="rounded-2xl border-line bg-mist"
              value={form.date}
              onChange={(input) => setForm({ ...form, date: input.target.value })}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold text-ink">
            Inicio
            <input
              required
              type="time"
              className="rounded-2xl border-line bg-mist"
              value={form.startTime}
              onChange={(input) => setForm({ ...form, startTime: input.target.value })}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold text-ink">
            Fin
            <input
              required
              type="time"
              className="rounded-2xl border-line bg-mist"
              value={form.endTime}
              onChange={(input) => setForm({ ...form, endTime: input.target.value })}
            />
          </label>
        </div>
        <label className="grid gap-1.5 text-sm font-bold text-ink">
          Lugar
          <input
            className="rounded-2xl border-line bg-mist"
            placeholder="Sede, salon, predio..."
            value={form.location}
            onChange={(input) => setForm({ ...form, location: input.target.value })}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <label className="grid gap-1.5 text-sm font-bold text-ink">
            Categoria
            <input
              className="rounded-2xl border-line bg-mist"
              placeholder="Reunion, social, actividad..."
              value={form.category}
              onChange={(input) => setForm({ ...form, category: input.target.value })}
            />
          </label>
          <div className="grid gap-1.5 text-sm font-bold text-ink">
            Color
            <div className="flex h-11 items-center gap-2">
              {defaultEventColors.map((color) => (
                <button
                  key={color}
                  className={cn("size-8 rounded-full ring-offset-2", form.color === color && "ring-2 ring-ink")}
                  style={{ backgroundColor: color }}
                  type="button"
                  onClick={() => setForm({ ...form, color })}
                  aria-label={`Color ${color}`}
                />
              ))}
            </div>
          </div>
        </div>
        <label className="grid gap-1.5 text-sm font-bold text-ink">
          Descripcion opcional
          <textarea
            className="min-h-24 rounded-2xl border-line bg-mist"
            placeholder="Notas, contexto o recordatorios"
            value={form.description}
            onChange={(input) => setForm({ ...form, description: input.target.value })}
          />
        </label>
        {error ? <p className="rounded-2xl bg-red-50 p-3 text-sm font-bold text-danger">{error}</p> : null}
        <div className="flex gap-2">
          {onCancel ? (
            <button className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-black text-slate-700" type="button" onClick={onCancel}>
              Cancelar
            </button>
          ) : null}
          <button
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-black text-white disabled:opacity-60"
            disabled={saving}
          >
            {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
            {event ? "Guardar cambios" : "Crear evento"}
          </button>
        </div>
      </form>
    </section>
  );
}
