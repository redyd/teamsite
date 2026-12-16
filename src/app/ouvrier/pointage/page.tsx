"use client";

import { useState } from "react";
import { byId, currentWorkerId } from "@/data/demo";
import { scanQr, useDemo } from "@/data/store";
import { Button, Card, Item, List, PageHeader } from "@/components/ui";

export default function Pointage() {
  const s = useDemo();
  const [scanning, setScanning] = useState(false);
  const me = byId(s.workers, currentWorkerId);
  const action = me.checkOut ? null : me.checkIn ? "sortie" : "arrivée";

  return (
    <>
      <PageHeader title="Pointage" subtitle="Scanner le QR code à l'entrée du chantier" />
      <div className="flex flex-col gap-4">
        <Card>
          <div className="mb-4 grid grid-cols-2 gap-3 text-center">
            <div><p className="eyebrow text-muted">Arrivée</p><p className="font-display text-4xl font-extrabold">{me.checkIn ?? "—"}</p></div>
            <div><p className="eyebrow text-muted">Départ</p><p className="font-display text-4xl font-extrabold">{me.checkOut ?? "—"}</p></div>
          </div>
          {scanning ? (
            <>
              <div className="mb-4 flex aspect-square flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-4 border-dashed border-accent bg-obsidian text-ivory">
                <span aria-hidden className="text-6xl">▣</span>
                <p className="font-mono text-[13px] uppercase tracking-[0.1em]">QR « Chantier Bruxelles » détecté</p>
              </div>
              <Button large onClick={() => { scanQr(); setScanning(false); }}>Confirmer {action === "sortie" ? "le départ" : "l'arrivée"}</Button>
              <Button secondary className="mt-3 w-full" onClick={() => setScanning(false)}>Annuler</Button>
            </>
          ) : action ? (
            <Button large onClick={() => setScanning(true)}>▣ Scanner le QR code</Button>
          ) : (
            <p role="status" className="text-center font-semibold text-foreground">Journée terminée. Pointage transmis.</p>
          )}
        </Card>
        <Card title="Mon historique">
          <List>
            {s.pointages.filter((p) => p.worker === me.id).map((p) => (
              <Item key={p.id} title={p.date} meta={`Arrivée ${p.in} · Départ ${p.out}`} />
            ))}
          </List>
        </Card>
      </div>
    </>
  );
}
