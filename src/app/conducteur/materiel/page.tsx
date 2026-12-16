"use client";

import { useState } from "react";
import { fmtDate, isPresent } from "@/data/demo";
import { useGlobal } from "@/data/store";
import { materialSite, needed, teamAvailability, teamMembers } from "@/data/supervision";
import { Badge, Card, Field, inputCls, Item, List, PageHeader, Stat, Table } from "@/components/ui";

export default function Materiel() {
  const s = useGlobal();
  const [site, setSite] = useState("all");
  const siteName = (id: string) => s.sites.find((x) => x.id === id)?.name ?? "—";
  const teamName = (id?: string) => (id ? s.teams.find((t) => t.id === id)?.name ?? "—" : "—");
  const mats = s.materials.filter((m) => site === "all" || materialSite(m) === site);
  const short = mats.filter((m) => m.stock < needed(m));
  const risky = mats.filter((m) => m.deliveryStatus === "En retard" || m.deliveryStatus === "Non confirmée");
  const teams = s.teams.filter((t) => site === "all" || t.site === site);
  const free = s.workers.filter((w) => !w.team);

  return (
    <>
      <PageHeader title="Matériel et ressources" subtitle="Besoins en matériel et en personnel de tous les chantiers" />
      <div className="mb-4 max-w-sm">
        <Field label="Chantier">
          <select value={site} onChange={(e) => setSite(e.target.value)} className={inputCls}>
            <option value="all">Tous les chantiers</option>
            {s.sites.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Références suivies" value={mats.length} />
        <Stat label="En manque" value={short.length} hint="disponible < nécessaire" />
        <Stat label="Livraisons à risque" value={risky.length} hint="en retard ou non confirmées" />
        <Stat label="Ouvriers disponibles" value={free.length} hint="sans équipe" />
      </div>

      <Card title="Besoins en matériel" className="mt-4">
        <Table
          head={["Matériel", "Chantier", "Équipe", "Nécessaire", "Disponible", "Livraison", "État"]}
          rows={mats.map((m) => {
            const missing = needed(m) - m.stock;
            return [
              <span key="n" className="font-semibold">{m.name}</span>,
              siteName(materialSite(m)),
              teamName(m.team),
              `${needed(m)} ${m.unit}`,
              <span key="a" className={missing > 0 ? "font-semibold text-red-700" : ""}>{m.stock} {m.unit}{missing > 0 && ` (−${missing})`}</span>,
              m.deliveryDate ? fmtDate(m.deliveryDate) : m.delivery ?? "—",
              <Badge key="s">{m.deliveryStatus ?? (missing > 0 ? "Manque" : "OK")}</Badge>,
            ];
          })}
        />
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Manques et risques de retard" className="min-w-0">
          {short.length + risky.length === 0 ? <p className="text-muted">Aucun risque identifié.</p> : (
            <List>
              {[...new Set([...risky, ...short])].map((m) => (
                <Item
                  key={m.id}
                  title={m.name}
                  meta={`${siteName(materialSite(m))} · ${m.stock}/${needed(m)} ${m.unit}${m.deliveryStatus ? ` · livraison ${m.deliveryStatus.toLowerCase()}` : ""}${m.deliveryDate ? ` (${fmtDate(m.deliveryDate)})` : ""}`}
                  right={<Badge>{m.deliveryStatus === "En retard" ? "En retard" : m.stock < needed(m) ? "Manque" : "Non confirmée"}</Badge>}
                />
              ))}
            </List>
          )}
        </Card>
        <Card title="Ressources humaines" className="min-w-0">
          <Table
            head={["Équipe", "Chantier", "Effectif", "Présents", "Statut"]}
            rows={teams.map((t) => {
              const m = teamMembers(s, t.id);
              return [t.name, siteName(t.site), m.length, m.filter(isPresent).length, <Badge key="s">{teamAvailability(s, t.id).status}</Badge>];
            })}
          />
          <p className="mt-3 text-[15px]">
            <strong>Disponibles sans équipe :</strong> {free.length ? free.map((w) => `${w.name} (${w.trade})`).join(", ") : "aucun"}
          </p>
        </Card>
      </div>
    </>
  );
}
