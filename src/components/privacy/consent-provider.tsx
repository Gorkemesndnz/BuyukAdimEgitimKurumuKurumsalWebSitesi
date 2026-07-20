"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Cookie, Settings2, ShieldCheck } from "lucide-react";

type ConsentState = "pending" | "unset" | "accepted" | "rejected";

type ConsentContextValue = {
  externalMediaAllowed: boolean;
  state: ConsentState;
  allowExternalMedia: () => void;
  openPreferences: () => void;
};

const STORAGE_KEY = "buyuk-adim-cookie-preferences-v1";
const CONSENT_EVENT = "buyuk-adim-consent-change";

const ConsentContext = createContext<ConsentContextValue | null>(null);

function getSnapshot(): ConsentState {
  const value = window.localStorage.getItem(STORAGE_KEY);
  if (value === "accepted" || value === "rejected") return value;
  return "unset";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
  };
}

function saveConsent(value: Exclude<ConsentState, "pending" | "unset">) {
  window.localStorage.setItem(STORAGE_KEY, value);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore<ConsentState>(subscribe, getSnapshot, () => "pending");
  const [panelOpen, setPanelOpen] = useState(false);
  const [draftExternalMedia, setDraftExternalMedia] = useState(false);

  const closeWithConsent = useCallback((value: "accepted" | "rejected") => {
    saveConsent(value);
    setPanelOpen(false);
  }, []);

  const allowExternalMedia = useCallback(() => closeWithConsent("accepted"), [closeWithConsent]);

  const openPreferences = useCallback(() => {
    setDraftExternalMedia(state === "accepted");
    setPanelOpen(true);
  }, [state]);

  const contextValue = useMemo<ConsentContextValue>(() => ({
    externalMediaAllowed: state === "accepted",
    state,
    allowExternalMedia,
    openPreferences,
  }), [allowExternalMedia, openPreferences, state]);

  const shouldShowPanel = state === "unset" || panelOpen;

  return (
    <ConsentContext.Provider value={contextValue}>
      {children}

      {state !== "pending" && shouldShowPanel ? (
        <section
          className="fixed inset-x-2 bottom-24 z-[160] max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-2xl border border-line bg-white p-3 shadow-[0_24px_70px_rgba(18,61,74,0.24)] sm:inset-x-4 sm:p-4 md:bottom-4 md:max-h-[calc(100dvh-2rem)]"
          aria-labelledby="cookie-consent-heading"
          aria-describedby="cookie-consent-description"
        >
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(28rem,auto)] lg:items-center">
            <div className="min-w-0">
              <div className="flex items-start gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky text-brand">
                  <Cookie className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 id="cookie-consent-heading" className="text-base font-extrabold leading-tight text-ink sm:text-lg">Çerez ve harici içerik tercihleri</h2>
                  <p id="cookie-consent-description" className="mt-1 max-w-3xl text-xs leading-5 text-ink-soft sm:text-sm sm:leading-6">
                    Harici içerik tercihinizi hatırlamak için gerekli yerel depolamayı kullanıyoruz. Google Haritalar ve YouTube yalnızca olumlu seçiminizden sonra yüklenir; analitik veya reklam çerezi kullanmıyoruz.{" "}
                    <Link href="/cerez-politikasi" className="focus-ring inline font-extrabold text-brand underline underline-offset-4">
                      Çerez politikasını inceleyin
                    </Link>
                  </p>
                </div>
              </div>

              {panelOpen ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="flex gap-2.5 rounded-xl border border-line bg-sky/30 p-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-extrabold text-ink">Gerekli tercih kaydı</p>
                      <p className="mt-1 text-xs leading-5 text-ink-soft">Harici içerik kararınızı hatırlamak için kullanılır. Tarayıcı verisini temizlediğinizde silinir.</p>
                    </div>
                  </div>
                  <label className="flex cursor-pointer gap-2.5 rounded-xl border border-line p-3">
                    <input
                      type="checkbox"
                      checked={draftExternalMedia}
                      onChange={(event) => setDraftExternalMedia(event.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-brand"
                    />
                    <span>
                      <span className="block text-sm font-extrabold text-ink">Harici içerikler</span>
                      <span className="mt-1 block text-xs leading-5 text-ink-soft">Google Haritalar ve YouTube içeriklerini etkinleştirir.</span>
                    </span>
                  </label>
                </div>
              ) : null}

            </div>

            <div className="grid grid-cols-3 items-stretch gap-1.5 sm:gap-2 lg:min-w-[28rem]">
              <button
                type="button"
                onClick={() => closeWithConsent("rejected")}
                className="focus-ring min-h-11 w-full rounded-full border border-brand/25 px-1.5 text-[0.625rem] font-extrabold leading-tight text-brand hover:bg-sky/45 min-[360px]:px-2 min-[360px]:text-xs sm:px-3 sm:text-sm"
              >
                Reddet
              </button>
              <button
                type="button"
                onClick={panelOpen ? () => closeWithConsent(draftExternalMedia ? "accepted" : "rejected") : openPreferences}
                className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-full border border-brand/25 px-1.5 text-[0.625rem] font-extrabold leading-tight text-brand hover:bg-sky/45 min-[360px]:gap-1.5 min-[360px]:px-2 min-[360px]:text-xs sm:px-3 sm:text-sm"
              >
                {panelOpen ? "Tercihleri kaydet" : "Tercihler"}
                {!panelOpen ? <Settings2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" /> : null}
              </button>
              <button
                type="button"
                onClick={() => closeWithConsent("accepted")}
                className="focus-ring min-h-11 w-full rounded-full bg-brand px-1.5 text-[0.625rem] font-extrabold leading-tight text-white hover:bg-brand-dark min-[360px]:px-2 min-[360px]:text-xs sm:px-3 sm:text-sm"
              >
                İzin ver
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used within ConsentProvider");
  return context;
}
