"use client";

import { useEffect, useState } from "react";
import { Download, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function PwaInstaller() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOnline(navigator.onLine);

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    const updateOnline = () => setOnline(navigator.onLine);

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);

    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js");
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold",
          online ? "bg-emerald-50 text-leaf" : "bg-yellow-50 text-amber-700"
        )}
      >
        <Wifi size={13} />
        {online ? "Online" : "Offline"}
      </span>
      {installEvent ? (
        <button
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white"
          onClick={async () => {
            await installEvent.prompt();
            setInstallEvent(null);
          }}
        >
          <Download size={14} />
          Instalar
        </button>
      ) : null}
    </div>
  );
}
