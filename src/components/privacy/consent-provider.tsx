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
          className="fixed inset-x-3 bottom-20 z-[160] mx-auto max-w-4xl rounded-2xl border border-line bg-white p-5 shadow-[0_24px_70px_rgba(18,61,74,0.24)] sm:bottom-5 sm:p-6"
          aria-labelledby="cookie-consent-heading"
          aria-describedby="cookie-consent-description"
        >
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky text-brand">
                  <Cookie className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="cookie-consent-heading" className="text-lg font-extrabold text-ink">Çerez ve harici içerik tercihleri</h2>
                  <p id="cookie-consent-description" className="mt-1 max-w-2xl text-sm leading-6 text-ink-soft">
                    Site işlevleri için gerekli yerel depolamayı kullanıyoruz. Google Haritalar ve YouTube yalnızca izin verirseniz yüklenir; analitik veya reklam çerezi kullanmıyoruz.
                  </p>
                </div>
              </div>

              {panelOpen ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="flex gap-3 rounded-xl border border-line bg-sky/30 p-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-extrabold text-ink">Gerekli depolama</p>
                      <p className="mt-1 text-xs leading-5 text-ink-soft">Tercihinizi hatırlamak ve güvenli site işlevleri için kullanılır. Kapatılamaz.</p>
                    </div>
                  </div>
                  <label className="flex cursor-pointer gap-3 rounded-xl border border-line p-4">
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

              <Link href="/cerez-politikasi" className="focus-ring mt-3 inline-flex text-xs font-extrabold text-brand underline underline-offset-4">
                Çerez politikasını inceleyin
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:max-w-sm lg:justify-end">
              <button
                type="button"
                onClick={() => closeWithConsent("rejected")}
                className="focus-ring min-h-11 rounded-full border border-brand/25 px-4 text-sm font-extrabold text-brand hover:bg-sky/45"
              >
                Tümünü reddet
              </button>
              <button
                type="button"
                onClick={panelOpen ? () => closeWithConsent(draftExternalMedia ? "accepted" : "rejected") : openPreferences}
                className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand/25 px-4 text-sm font-extrabold text-brand hover:bg-sky/45"
              >
                {panelOpen ? "Tercihleri kaydet" : "Tercihler"}
                {!panelOpen ? <Settings2 className="h-4 w-4" aria-hidden="true" /> : null}
              </button>
              <button
                type="button"
                onClick={() => closeWithConsent("accepted")}
                className="focus-ring col-span-2 min-h-11 rounded-full bg-brand px-4 text-sm font-extrabold text-white hover:bg-brand-dark"
              >
                Tümünü kabul et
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
