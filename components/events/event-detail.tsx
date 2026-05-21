"use client";

import { Pencil, Trash2, X } from "lucide-react";
import { motion } from "framer-motion";
import type { CalendarEvent } from "@/types/domain";
import { formatEventDate } from "@/components/calendar/event-calendar";

export function EventDetail({
  event,
  deleting,
  onClose,
  onEdit,
  onDelete
}: {
  event: CalendarEvent | null;
  deleting: boolean;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (event: CalendarEvent) => void;
}) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-ink/35 p-4 backdrop-blur-sm" onClick={onClose}>
      <motion.section
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mx-auto mt-14 max-w-lg rounded-3xl bg-white p-5 shadow-soft"
        onClick={(clickEvent) => clickEvent.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: event.color }} />
              {event.category || "Sin categoria"}
            </span>
            <h2 className="mt-3 text-2xl font-black text-ink">{event.title}</h2>
          </div>
          <button className="grid size-10 place-items-center rounded-full bg-slate-100 text-slate-600" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="mt-5 rounded-2xl bg-mist p-4 text-sm font-semibold text-slate-700">
          <p>{formatEventDate(event)}</p>
          <p className="mt-1">{event.startTime} a {event.endTime}</p>
          {event.location ? <p className="mt-1">{event.location}</p> : null}
        </div>
        {event.description ? <p className="mt-4 text-sm leading-6 text-slate-600">{event.description}</p> : null}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-black text-white"
            onClick={() => onEdit(event)}
          >
            <Pencil size={17} />
            Editar
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-black text-danger disabled:opacity-60"
            disabled={deleting}
            onClick={() => onDelete(event)}
          >
            <Trash2 size={17} />
            Eliminar
          </button>
        </div>
      </motion.section>
    </div>
  );
}
