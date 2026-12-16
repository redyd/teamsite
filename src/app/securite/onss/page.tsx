"use client";

import { useState } from "react";
import { byId, ONSS_SENT, teamName } from "@/data/demo";
import { transmitOnss, useDemo } from "@/data/store";
import { Badge, Button, Card, PageHeader, Table } from "@/components/ui";

export default function Onss() {
  const s = useDemo();
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const pending = s.pointages.filter((p) => p.onss !== ONSS_SENT).length;

  const send = () => {
    setSending(true);
    setDone(false);
    setTimeout(() => { transmitOnss(); setSending(false); setDone(true); }, 2200);
  };

  return (
    <>
      <PageHeader title="Transmission ONSS" subtitle="Check In and Out at Work · déclaration des présences sur chantier" />
      <div className="flex flex-col gap-4">
        <div role="note" className="rounded-[var(--radius-btn)] border-2 border-foreground bg-accent px-4 py-3 font-semibold text-foreground">
          ⚠ Simulation de démonstration : aucune donnée n&apos;est réellement transmise à l&apos;ONSS. Cet écran n&apos;est ni conforme ni certifié.
        </div>
        <Card>
          <div className="flex flex-wrap items-center gap-4">
            <Button onClick={send} disabled={sending || pending === 0 || s.offline}>
              {sending ? "Envoi en cours…" : `Simuler l'envoi à l'ONSS (${pending})`}
            </Button>
            {s.offline && <p className="font-semibold text-red-700">Connexion Internet requise : l&apos;envoi partira au retour du réseau.</p>}
            {!sending && pending === 0 && <p role="status" className="font-semibold text-emerald-800">✓ {done ? "Pointages envoyés (simulation)." : "Tous les pointages sont envoyés (simulation)."}</p>}
          </div>
          {sending && (
            <div className="mt-4" role="status" aria-label="Transmission en cours">
              <p className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">Connexion au service Check In and Out at Work (simulé)…</p>
              <div className="h-3 overflow-hidden rounded-full bg-background">
                <div className="h-3 animate-[onss_2.2s_ease-in-out_forwards] rounded-full bg-accent" />
              </div>
            </div>
          )}
        </Card>
        <Card title="Pointages déclarés">
          <Table
            head={["Date", "Ouvrier", "Équipe", "Arrivée", "Départ", "Statut de transmission"]}
            rows={s.pointages.map((p) => {
              const w = byId(s.workers, p.worker);
              return [p.date, w.name, teamName(s.teams, w.team), p.in, p.out, <Badge key="o">{sending && p.onss !== ONSS_SENT ? "Envoi…" : p.onss}</Badge>];
            })}
          />
        </Card>
      </div>
    </>
  );
}
