import { useSyncExternalStore } from "react";
import type { Banca } from "./incidence-data";

const key = "o-plano:tjgo-audit-bank";
const listeners = new Set<() => void>();
let current: Banca = "verbena";
function snapshot(): Banca {
  if (typeof window === "undefined") return "verbena";
  try { const saved = window.localStorage.getItem(key); if (saved === "fgv" || saved === "verbena") return saved; } catch { /* armazenamento indisponível */ }
  return current;
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => { if (event.key === key || event.key === null) listener(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
function setBank(bank: Banca) {
  current = bank;
  try { window.localStorage.setItem(key, bank); } catch { /* mantém a escolha em memória */ }
  listeners.forEach(listener => listener());
}
export function useTjgoAuditBank() {
  return [useSyncExternalStore(subscribe, snapshot, () => "verbena" as Banca), setBank] as const;
}
