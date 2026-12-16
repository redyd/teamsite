"use client";

// Inventaire de fin de journée : scan QR simulé, comptage, récapitulatif puis confirmation.
import { useState } from "react";
import { byId } from "@/data/demo";
import { confirmInventory, useDemo } from "@/data/store";
import { Button, Card, Field, inputCls, Table } from "./ui";

export function Inventory() {
  const s = useDemo();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [scanning, setScanning] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const pick = (id: string) => {
    setCurrent(id);
    setCounts((c) => (id in c ? c : { ...c, [id]: byId(s.materials, id).stock }));
    setSaved(false);
  };

  // Le « scan » trouve le prochain matériel pas encore compté.
  const scan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      const next = s.materials.find((m) => !(m.id in counts)) ?? s.materials[0];
      pick(next.id);
    }, 1200);
  };

  const counted = Object.keys(counts);
  const m = current ? byId(s.materials, current) : null;

  return (
    <Card title="Inventaire de fin de journée">
      <p className="mb-4 text-[15px] text-muted">
        {s.stockCheckedAt ? `Dernier inventaire validé à ${s.stockCheckedAt}.` : "Pas encore d'inventaire aujourd'hui."} Scannez le QR code collé sur chaque matériel et saisissez la quantité restante.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          {scanning ? (
            <div role="status" className="flex aspect-video flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-4 border-dashed border-accent bg-obsidian text-ivory">
              <span aria-hidden className="animate-pulse text-5xl">▣</span>
              <p className="font-mono text-[13px] uppercase tracking-[0.1em]">Recherche d&apos;un QR code…</p>
            </div>
          ) : m ? (
            <div className="rounded-[var(--radius-card)] border-2 border-foreground bg-background p-4">
              <p className="eyebrow text-muted">QR détecté</p>
              <p className="mt-1 font-display text-2xl font-bold uppercase">{m.name}</p>
              <p className="text-[15px] text-muted">Stock enregistré : {m.stock} {m.unit}</p>
              <div className="mt-3 flex items-end gap-2">
                <Button secondary aria-label="Moins" onClick={() => setCounts((c) => ({ ...c, [m.id]: Math.max(0, c[m.id] - 1) }))}>−</Button>
                <Field label={`Quantité restante (${m.unit})`}>
                  <input type="number" min={0} value={counts[m.id]} onChange={(e) => setCounts((c) => ({ ...c, [m.id]: Math.max(0, Number(e.target.value) || 0) }))} className={`${inputCls} text-center text-xl`} />
                </Field>
                <Button secondary aria-label="Plus" onClick={() => setCounts((c) => ({ ...c, [m.id]: c[m.id] + 1 }))}>+</Button>
              </div>
              <Button className="mt-3 w-full" onClick={() => setCurrent(null)}>Valider ce matériel</Button>
            </div>
          ) : (
            <Button onClick={scan}>▣ Scanner un QR matériel</Button>
          )}
          {!scanning && !m && (
            <Field label="Ou choisir dans la liste">
              <select value="" onChange={(e) => pick(e.target.value)} className={inputCls}>
                <option value="" disabled>Choisir un matériel…</option>
                {s.materials.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
              </select>
            </Field>
          )}
        </div>
        <div>
          {counted.length === 0 ? (
            <p className="text-muted">{saved ? "" : "Aucun matériel compté pour l'instant."}</p>
          ) : (
            <>
              <Table
                head={["Matériel", "Avant", "Restant", "Écart"]}
                rows={counted.map((id) => {
                  const x = byId(s.materials, id);
                  const diff = counts[id] - x.stock;
                  return [x.name, `${x.stock} ${x.unit}`, <strong key="r">{counts[id]} {x.unit}</strong>, diff === 0 ? "—" : <span key="d" className={diff < 0 ? "font-semibold text-red-700" : "font-semibold text-emerald-800"}>{diff > 0 ? `+${diff}` : diff}</span>];
                })}
              />
              <div className="mt-3 flex flex-wrap gap-3">
                <Button onClick={() => { confirmInventory(counts); setCounts({}); setCurrent(null); setSaved(true); }}>Confirmer les modifications ({counted.length})</Button>
                <Button secondary onClick={() => { setCounts({}); setCurrent(null); }}>Annuler</Button>
              </div>
            </>
          )}
          {saved && <p role="status" className="mt-3 font-semibold text-emerald-800">✓ Stock mis à jour{s.stockCheckedAt ? ` à ${s.stockCheckedAt}` : ""}.</p>}
        </div>
      </div>
    </Card>
  );
}
