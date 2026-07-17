"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";

type NetworkState = "online" | "offline" | "restored";

export function NetworkStatusBanner() {
  const [networkState, setNetworkState] = useState<NetworkState>("online");

  useEffect(() => {
    let restoredTimer: number | undefined;
    const initialStateTimer = window.setTimeout(() => {
      if (!navigator.onLine) setNetworkState("offline");
    }, 0);

    const handleOffline = () => setNetworkState("offline");
    const handleOnline = () => {
      setNetworkState("restored");
      restoredTimer = window.setTimeout(() => setNetworkState("online"), 3200);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.clearTimeout(initialStateTimer);
      if (restoredTimer) window.clearTimeout(restoredTimer);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (networkState === "online") return null;

  const isOffline = networkState === "offline";

  return (
    <div className="feedback-enter fixed inset-x-3 top-3 z-[250] mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-white/70 bg-white/92 p-3 shadow-[0_18px_50px_rgba(0,76,94,0.18)] backdrop-blur-xl" role={isOffline ? "alert" : "status"} aria-live={isOffline ? "assertive" : "polite"}>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${isOffline ? "bg-amber-50 text-amber-700" : "bg-mint text-brand-dark"}`}>
        <Icon name={isOffline ? "wifi-off" : "check"} className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold text-ink">{isOffline ? "İnternet bağlantısı kesildi" : "Bağlantı yeniden kuruldu"}</p>
        <p className="mt-0.5 text-xs leading-5 text-ink-soft">{isOffline ? "Sayfaları inceleyebilirsiniz; formu bağlantı geldikten sonra gönderebilirsiniz." : "Tüm işlemlere kaldığınız yerden devam edebilirsiniz."}</p>
      </div>
      {isOffline ? <button type="button" onClick={() => window.location.reload()} className="focus-ring shrink-0 rounded-full border border-brand/20 px-3 py-2 text-xs font-extrabold text-brand-dark">Yenile</button> : null}
    </div>
  );
}
