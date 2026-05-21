"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import { addDays, format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import type { EventClickArg, EventInput as FullCalendarEventInput } from "@fullcalendar/core";
import type { CalendarEvent } from "@/types/domain";
import { isRecommendedFreeDay } from "@/lib/intelligence/insights";

export function EventCalendar({
  events,
  onEventClick,
  onDateClick
}: {
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onDateClick: (date: string) => void;
}) {
  const calendarEvents: FullCalendarEventInput[] = [
    ...getFreeFridaySaturdayEvents(events),
    ...events.map((event) => ({
      id: event.id,
      title: event.title,
      start: `${event.date}T${event.startTime}`,
      end: `${event.date}T${event.endTime}`,
      backgroundColor: event.color,
      borderColor: event.color,
      textColor: "#ffffff"
    }))
  ];

  return (
    <section className="rounded-3xl border border-line bg-white p-3 shadow-sm sm:p-4">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale="es"
        height="auto"
        firstDay={1}
        nowIndicator
        selectable
        events={calendarEvents}
        dateClick={(arg) => onDateClick(arg.dateStr)}
        eventClick={(arg: EventClickArg) => {
          if (arg.event.extendedProps.kind === "free-date") {
            onDateClick(arg.event.startStr);
            return;
          }

          const event = events.find((item) => item.id === arg.event.id);
          if (event) onEventClick(event);
        }}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,listWeek"
        }}
        buttonText={{
          today: "Hoy",
          month: "Mes",
          week: "Semana",
          list: "Lista"
        }}
      />
    </section>
  );
}

export function Next21Strip({ events, onDateClick }: { events: CalendarEvent[]; onDateClick: (date: string) => void }) {
  const today = new Date();
  const days = Array.from({ length: 21 }, (_, index) => addDays(today, index));

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {days.map((day) => {
        const date = format(day, "yyyy-MM-dd");
        const dayEvents = events.filter((event) => event.date === date);
        const hasEvent = dayEvents.length > 0;
        const isRecommendedFree = !hasEvent && isRecommendedFreeDay(day);

        return (
          <button
            key={date}
            className="min-w-[4.6rem] rounded-2xl border border-line bg-white p-3 text-center shadow-sm"
            onClick={() => onDateClick(date)}
            type="button"
          >
            <div className="text-[11px] font-bold uppercase text-slate-400">{format(day, "EEE", { locale: es })}</div>
            <div className="mt-1 text-xl font-black text-ink">{format(day, "d")}</div>
            <div
              className="mx-auto mt-2 size-2.5 rounded-full"
              style={{ backgroundColor: hasEvent ? dayEvents[0].color : isRecommendedFree ? "#12a970" : "#cbd5e1" }}
            />
            <div className="mt-1 text-[10px] font-bold text-slate-400">
              {hasEvent ? `${dayEvents.length} ev.` : isRecommendedFree ? "Libre" : "Sin evento"}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function formatEventDate(event: CalendarEvent) {
  return format(parseISO(event.date), "EEEE d 'de' MMMM", { locale: es });
}

function getFreeFridaySaturdayEvents(events: CalendarEvent[]): FullCalendarEventInput[] {
  const today = new Date();
  const days = Array.from({ length: 21 }, (_, index) => addDays(today, index));

  return days
    .filter((day) => {
      const date = format(day, "yyyy-MM-dd");
      return isRecommendedFreeDay(day) && !events.some((event) => event.date === date);
    })
    .map((day) => {
      const date = format(day, "yyyy-MM-dd");

      return {
        id: `free-${date}`,
        title: "Libre",
        start: date,
        allDay: true,
        backgroundColor: "#12a970",
        borderColor: "#12a970",
        textColor: "#ffffff",
        extendedProps: { kind: "free-date" }
      };
    });
}
