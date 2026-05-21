"use client";

import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-6">
      <section className="max-w-md rounded-2xl border border-line bg-white p-6 shadow-soft">
        <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-red-50 text-danger">
          <AlertTriangle />
        </div>
        <h1 className="text-xl font-bold text-ink">No pudimos cargar la agenda</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">{error.message}</p>
        <button
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white"
          onClick={reset}
        >
          <RefreshCcw size={16} />
          Reintentar
        </button>
      </section>
    </main>
  );
}
