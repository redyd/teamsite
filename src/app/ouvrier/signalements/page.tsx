"use client";

import { useState } from "react";
import { byId, currentWorkerId, severities, zones, type Incident } from "@/data/demo";
import { addIncident, addMaterialReport, useDemo } from "@/data/store";
import { Badge, Button, Card, Choice, Field, inputCls, Item, List, PageHeader } from "@/components/ui";
import { PhotoInput } from "@/components/PhotoInput";

type Mode = "danger" | "materiel" | null;

export default function Signalements() {
  const s = useDemo();
  const [mode, setMode] = useState<Mode>(null);
  const [sent, setSent] = useState<string | null>(null);
  // Formulaire danger
  const [photo, setPhoto] = useState<string>();
  const [zone, setZone] = useState("");
  const [severity, setSeverity] = useState<Incident["severity"]>();
  const [note, setNote] = useState("");
  // Formulaire matériel
  const [material, setMaterial] = useState("");
  const [qty, setQty] = useState(1);

  const open = (m: Mode) => {
    setMode(m); setSent(null); setPhoto(undefined); setZone(""); setSeverity(undefined); setNote(""); setMaterial(""); setQty(1);
  };

  const myIncidents = s.incidents.filter((i) => i.reporter === currentWorkerId);
  const myReports = s.materialReports.filter((r) => r.worker === currentWorkerId);

  return (
    <>
      <PageHeader title="Signalements" subtitle="Photo, lieu, gravité : 3 gestes" />
      <div className="flex flex-col gap-4">
        {sent && <p role="status" className="rounded-[var(--radius-btn)] bg-emerald-800 px-4 py-3 font-semibold text-ivory">✓ {sent}</p>}

        {mode === null && (
          <Card>
            <div className="flex flex-col gap-3">
              <Button large onClick={() => open("danger")}>⚠ Signaler un danger</Button>
              <Button large onClick={() => open("materiel")}>📦 Il manque du matériel</Button>
            </div>
          </Card>
        )}

        {mode === "danger" && (
          <Card title="Signaler un danger">
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                addIncident({ title: note.trim() || "Danger signalé", zone, severity: severity!, photo });
                setMode(null);
                setSent("Alerte envoyée à Sophie (chef) et Marc (sécurité).");
              }}
            >
              <Field label="1. Photo"><PhotoInput value={photo} onChange={setPhoto} /></Field>
              <Field label="2. Zone">
                <select required value={zone} onChange={(e) => setZone(e.target.value)} className={inputCls}>
                  <option value="" disabled>Choisir la zone…</option>
                  {zones.map((z) => <option key={z}>{z}</option>)}
                </select>
              </Field>
              <div className="flex flex-col gap-1.5">
                <span className="eyebrow text-muted">3. Gravité</span>
                <Choice label="Gravité" options={severities} value={severity} onChange={setSeverity} />
              </div>
              <Field label="Description (facultatif)">
                <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex. garde-corps manquant" className={inputCls} />
              </Field>
              <Button large type="submit" disabled={!zone || !severity}>Envoyer l&apos;alerte</Button>
              <Button secondary onClick={() => setMode(null)}>Annuler</Button>
            </form>
          </Card>
        )}

        {mode === "materiel" && (
          <Card title="Matériel manquant">
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                addMaterialReport(material, qty, photo);
                setMode(null);
                setSent("Signalement envoyé à Sophie (chef de chantier).");
              }}
            >
              <Field label="Matériel">
                <select required value={material} onChange={(e) => setMaterial(e.target.value)} className={inputCls}>
                  <option value="" disabled>Choisir le matériel…</option>
                  {s.materials.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
              </Field>
              <div className="flex flex-col gap-1.5">
                <span className="eyebrow text-muted">Quantité{material && ` (${byId(s.materials, material).unit})`}</span>
                <div className="flex items-center gap-3">
                  <Button secondary aria-label="Moins" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</Button>
                  <input type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} aria-label="Quantité" className={`${inputCls} text-center text-xl`} />
                  <Button secondary aria-label="Plus" onClick={() => setQty((q) => q + 1)}>+</Button>
                </div>
              </div>
              <Field label="Photo (facultatif)"><PhotoInput value={photo} onChange={setPhoto} /></Field>
              <Button large type="submit" disabled={!material}>Envoyer</Button>
              <Button secondary onClick={() => setMode(null)}>Annuler</Button>
            </form>
          </Card>
        )}

        <Card title="Mes signalements">
          {myIncidents.length + myReports.length === 0 ? (
            <p className="text-muted">Aucun signalement pour l&apos;instant.</p>
          ) : (
            <List>
              {myIncidents.map((i) => (
                <Item key={i.id} title={`⚠ ${i.title}`} meta={`${i.time} · ${i.zone} · ${i.severity}`} right={<Badge>{i.status}</Badge>} />
              ))}
              {myReports.map((r) => (
                <Item key={r.id} title={`📦 ${byId(s.materials, r.material).name}`} meta={`${r.time} · ${r.quantity} ${byId(s.materials, r.material).unit}`} right={<Badge>{r.status}</Badge>} />
              ))}
            </List>
          )}
        </Card>
      </div>
    </>
  );
}
