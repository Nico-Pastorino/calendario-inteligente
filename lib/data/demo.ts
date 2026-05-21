import { addDays, format } from "date-fns";
import type { CalendarEvent } from "@/types/domain";

const today = new Date();

export const defaultEventColors = ["#2563eb", "#12a970", "#f59e0b", "#ef4444", "#7c3aed", "#0f766e"];

export const demoEvents: CalendarEvent[] = [
  {
    id: "demo-1",
    title: "Reunion de organizacion",
    date: format(addDays(today, 1), "yyyy-MM-dd"),
    startTime: "19:30",
    endTime: "21:00",
    location: "Sede central",
    description: "Revisar calendario del mes y definir responsables.",
    category: "Reunion",
    color: "#2563eb"
  },
  {
    id: "demo-2",
    title: "Actividad al aire libre",
    date: format(addDays(today, 6), "yyyy-MM-dd"),
    startTime: "16:00",
    endTime: "18:30",
    location: "Predio norte",
    description: "Encuentro abierto con cupos limitados.",
    category: "Actividad",
    color: "#12a970"
  },
  {
    id: "demo-3",
    title: "Cena mensual",
    date: format(addDays(today, 13), "yyyy-MM-dd"),
    startTime: "21:00",
    endTime: "23:30",
    location: "Salon principal",
    description: "",
    category: "Social",
    color: "#f59e0b"
  }
];
