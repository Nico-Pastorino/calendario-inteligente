"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Plus, Sparkles } from "lucide-react";
import type { CalendarEvent, CalendarInsight } from "@/types/domain";
import { BottomNav, type AppView } from "@/components/bottom-nav";
import { PwaInstaller } from "@/components/pwa-installer";
import { EventCalendar, Next21Strip } from "@/components/calendar/event-calendar";
import { EventCard } from "@/components/events/event-card";
import { EventDetail } from "@/components/events/event-detail";
import { EventForm } from "@/components/events/event-form";
import { InsightCard } from "@/components/insights/insight-card";
import { OrganizationPanel } from "@/components/organization/organization-panel";
import { buildCalendarInsights, sortByDateTime } from "@/lib/intelligence/insights";

export function AppShell({ initialEvents }: { initialEvents: CalendarEvent[] }) {
  const [events, setEvents] = useState(initialEvents);
  const [view, setView] = useState<AppView>("calendar");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [deleting, setDeleting] = useState(false);

  const insights = useMemo(() => buildCalendarInsights(events), [events]);
  const upcoming = useMemo(
    () => events.filter((event) => new Date(`${event.date}T00:00:00`) >= new Date(new Date().toDateString())).sort(sortByDateTime).slice(0, 5),
    [events]
  );

  function openNewEvent(date?: string) {
    setSelectedDate(date ?? "");
    setEditingEvent(null);
    setSelectedEvent(null);
    setView("new");
  }

  function upsertEvent(savedEvent: CalendarEvent) {
    setEvents((current) => {
      const exists = current.some((event) => event.id === savedEvent.id);
      const next = exists ? current.map((event) => (event.id === savedEvent.id ? savedEvent : event)) : [...current, savedEvent];
      return next.sort(sortByDateTime);
    });
    setEditingEvent(null);
    setView("calendar");
  }

  async function removeEvent(event: CalendarEvent) {
    const confirmed = window.confirm(`Eliminar "${event.title}"?`);
    if (!confirmed) return;

    setDeleting(true);
    const response = await fetch(`/api/events/${event.id}`, { method: "DELETE" });
    setDeleting(false);

    if (response.ok) {
      setEvents((current) => current.filter((item) => item.id !== event.id));
      setSelectedEvent(null);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 pb-28 pt-4 sm:px-6">
      <header className="sticky top-0 z-40 -mx-4 mb-4 border-b border-white/70 bg-white/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <button className="flex min-w-0 items-center gap-3 text-left" onClick={() => setView("calendar")}>
            <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink text-white">
              <CalendarDays size={21} />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-black text-ink">Calendario Inteligente</h1>
              <p className="truncate text-xs font-semibold text-slate-500">Eventos, fechas libres y organizacion</p>
            </div>
          </button>
          <PwaInstaller />
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${view}-${editingEvent?.id ?? "new"}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          {view === "calendar" ? (
            <CalendarHome
              events={events}
              insights={insights}
              upcoming={upcoming}
              onDateClick={openNewEvent}
              onEventClick={setSelectedEvent}
            />
          ) : null}
          {view === "new" ? (
            <EventForm
              event={editingEvent}
              selectedDate={selectedDate}
              onSaved={upsertEvent}
              onCancel={editingEvent ? () => setEditingEvent(null) : undefined}
            />
          ) : null}
          {view === "organize" ? (
            <OrganizationPanel events={events} onEventClick={setSelectedEvent} onDateClick={openNewEvent} />
          ) : null}
        </motion.div>
      </AnimatePresence>

      <EventDetail
        event={selectedEvent}
        deleting={deleting}
        onClose={() => setSelectedEvent(null)}
        onEdit={(event) => {
          setEditingEvent(event);
          setSelectedEvent(null);
          setView("new");
        }}
        onDelete={removeEvent}
      />
      <BottomNav active={view} onChange={setView} />
    </main>
  );
}

function CalendarHome({
  events,
  insights,
  upcoming,
  onDateClick,
  onEventClick
}: {
  events: CalendarEvent[];
  insights: CalendarInsight[];
  upcoming: CalendarEvent[];
  onDateClick: (date?: string) => void;
  onEventClick: (event: CalendarEvent) => void;
}) {
  return (
    <>
      <section className="rounded-[2rem] bg-ink p-5 text-white shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-blue-100">
              <Sparkles size={14} />
              Proximos 21 dias
            </p>
            <h2 className="mt-2 text-3xl font-black leading-tight">Mira eventos y huecos de un vistazo</h2>
          </div>
          <button className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-ink" onClick={() => onDateClick()}>
            <Plus />
          </button>
        </div>
        <div className="mt-5">
          <Next21Strip events={events} onDateClick={onDateClick} />
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-black text-ink">Sugerencias</h2>
          <span className="text-xs font-bold text-slate-500">Automatico</span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </section>

      <EventCalendar events={events} onEventClick={onEventClick} onDateClick={onDateClick} />

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-black text-ink">Proximos eventos</h2>
          <span className="text-xs font-bold text-slate-500">{upcoming.length} visibles</span>
        </div>
        <div className="grid gap-3">
          {upcoming.length ? (
            upcoming.map((event) => <EventCard key={event.id} event={event} onClick={onEventClick} />)
          ) : (
            <div className="rounded-3xl border border-dashed border-line bg-white p-5 text-sm text-slate-500">
              No hay eventos proximos. Toca un dia libre para cargar uno.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
