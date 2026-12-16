"use client";

// Simulation de perte de réseau : bouton dans l'en-tête et bandeau commun aux 3 espaces.
import Link from "next/link";
import { goOffline, restoreConnection, useDemo } from "@/data/store";

export function WifiIcon({ off = false, className = "size-5" }: { off?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden className={className}>
      <path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" opacity={off ? 0.35 : 1} />
      <circle cx="12" cy="19" r="1.3" fill="currentColor" />
      {off && <path d="M3 3l18 18" />}
    </svg>
  );
}

export function NetworkToggle() {
  const { offline } = useDemo();
  return (
    <button
      type="button"
      onClick={offline ? restoreConnection : goOffline}
      aria-pressed={offline}
      title={offline ? "Restaurer la connexion" : "Simuler une perte de connexion"}
      className={`flex items-center gap-1.5 rounded-[var(--radius-badge)] border-2 px-2 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
        offline ? "border-red-500 text-red-400" : "border-obsidian-border text-ivory-muted hover:text-accent"
      }`}
    >
      <WifiIcon off={offline} className="size-4" />
      {offline ? "Hors ligne" : "En ligne"}
    </button>
  );
}

export function NetworkBanner({ boxLink }: { boxLink?: string }) {
  const { offline, pending, syncing, synced } = useDemo();
  if (syncing) {
    return (
      <div role="status" className="flex items-center justify-center gap-3 bg-accent px-4 py-3 font-display text-[18px] font-bold uppercase text-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden className="size-5 animate-spin">
          <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
        </svg>
        Synchronisation de {pending} action(s)…
      </div>
    );
  }
  if (synced !== null) {
    return (
      <div role="status" className="bg-emerald-800 px-4 py-3 text-center font-display text-[18px] font-bold uppercase text-ivory">
        ✓ Connexion rétablie · {synced} action(s) synchronisée(s)
      </div>
    );
  }
  if (!offline) return null;
  return (
    <div role="status" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b-2 border-foreground bg-steel px-4 py-3 text-ivory">
      <span className="flex items-center gap-2 font-display text-[18px] font-bold uppercase">
        <WifiIcon off className="size-6 text-red-400" /> Mode hors ligne
      </span>
      <span className="text-[15px] text-ivory-muted">
        Réseau local du boîtier TeamSite actif · <strong className="text-accent">{pending} action(s) en attente</strong>
      </span>
      {boxLink && <Link href={boxLink} className="text-[15px] font-semibold text-accent underline underline-offset-4">Voir le boîtier</Link>}
      <button type="button" onClick={restoreConnection} className="btn-primary !px-4 !py-2 !text-[15px]">Restaurer la connexion</button>
    </div>
  );
}
