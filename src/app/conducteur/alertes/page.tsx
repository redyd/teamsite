"use client";

import { useMemo, useState } from "react";
import { contacts, incidentStatuses, type AlertStatus } from "@/data/demo";
import { sendConv, setAlertStatus, setIncidentStatus, useGlobal } from "@/data/store";
import { alertTypes, computeAlerts, type Alert } from "@/data/supervision";
import { Badge, Button, Field, inputCls, PageHeader, Stat } from "@/components/ui";

function Instruction({ alert, onDone }: { alert: Alert; onDone: (sent: boolean) => void }) {
  const s = useGlobal();
  const site = s.sites.find((x) => x.id === alert.site);
  const chef = contacts.find((c) => c.id === site?.manager);
  const [text, setText] = useState("");
  if (!chef) return null;
  return (
    <form
      className="mt-3 flex flex-col gap-2 rounded-[var(--radius-btn)] bg-background p-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        // La consigne arrive dans la conversation directe du chef (visible dans son espace pour Sophie).
        sendConv(`d-${chef.id}`, "Thomas", `[${alert.type}] ${alert.title}\n${text.trim()}`);
        if (alert.status === "Nouveau") {
          if (alert.incidentId) setIncidentStatus(alert.incidentId, "Pris en charge");
          else setAlertStatus(alert.key, "Pris en charge");
        }
        onDone(true);
      }}
    >
      <Field label={`Consigne pour ${chef.name} (${chef.role.toLowerCase()})`}>
        <textarea autoFocus rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ex. Sécuriser la zone et me rappeler avant midi." className={inputCls} />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" className="!px-4 !py-2 !text-[15px]">Envoyer la consigne</Button>
        <Button secondary className="!px-4 !py-2 !text-[15px]" onClick={() => onDone(false)}>Annuler</Button>
      </div>
    </form>
  );
}

export default function Alertes() {
  const s = useGlobal();
  const alerts = useMemo(() => computeAlerts(s), [s]);
  const [type, setType] = useState("all");
  const [site, setSite] = useState("all");
  const [status, setStatus] = useState("open");
  const [writing, setWriting] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const rank = { Haute: 0, Moyenne: 1, Faible: 2 };
  const shown = alerts
    .filter((a) => (type === "all" || a.type === type) && (site === "all" || a.site === site))
    .filter((a) => (status === "all" ? true : status === "open" ? a.status !== "Résolu" : a.status === status))
    .sort((a, b) => rank[a.severity] - rank[b.severity]);
  const count = (st: AlertStatus) => alerts.filter((a) => a.status === st).length;
  const change = (a: Alert, st: AlertStatus) => (a.incidentId ? setIncidentStatus(a.incidentId, st) : setAlertStatus(a.key, st));

  return (
    <>
      <PageHeader title="Alertes et suivi" subtitle="Tous les problèmes remontés par les chantiers" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Nouvelles" value={count("Nouveau")} />
        <Stat label="Prises en charge" value={count("Pris en charge")} />
        <Stat label="Résolues" value={count("Résolu")} />
        <Stat label="Priorité haute" value={alerts.filter((a) => a.severity === "Haute" && a.status !== "Résolu").length} hint="non résolues" />
      </div>

      <div className="my-4 flex flex-wrap items-end gap-3">
        <Field label="Type">
          <select value={type} onChange={(e) => setType(e.target.value)} className={inputCls}>
            <option value="all">Tous les types</option>
            {alertTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Chantier">
          <select value={site} onChange={(e) => setSite(e.target.value)} className={inputCls}>
            <option value="all">Tous les chantiers</option>
            {s.sites.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </Field>
        <Field label="État">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls}>
            <option value="open">À traiter</option>
            <option value="all">Toutes</option>
            {incidentStatuses.map((x) => <option key={x}>{x}</option>)}
          </select>
        </Field>
      </div>

      {sent && <p role="status" className="mb-4 rounded-[var(--radius-btn)] border-2 border-emerald-800 bg-background px-4 py-2 font-semibold text-emerald-800">✓ Consigne envoyée à {sent}.</p>}
      {shown.length === 0 && <p className="text-muted">Aucune alerte pour ces filtres.</p>}
      <ul className="flex flex-col gap-3">
        {shown.map((a) => {
          const chef = contacts.find((c) => c.id === s.sites.find((x) => x.id === a.site)?.manager);
          return (
            <li key={a.key} className={`card-surface border-l-[6px] p-4 ${a.severity === "Haute" ? "border-l-red-700" : a.severity === "Moyenne" ? "border-l-accent" : "border-l-muted"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                    {a.type} · {s.sites.find((x) => x.id === a.site)?.name ?? "—"}{a.team ? ` · ${s.teams.find((t) => t.id === a.team)?.name ?? ""}` : ""}
                  </p>
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-[15px] text-muted">{a.detail}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>{a.severity}</Badge>
                  <select aria-label={`État de ${a.title}`} value={a.status} onChange={(e) => change(a, e.target.value as AlertStatus)} className={`${inputCls} w-auto py-1.5`}>
                    {incidentStatuses.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </div>
              </div>
              {writing === a.key ? (
                <Instruction alert={a} onDone={(ok) => { setWriting(null); setSent(ok ? chef?.name ?? null : null); }} />
              ) : chef && a.status !== "Résolu" && (
                <button type="button" onClick={() => { setWriting(a.key); setSent(null); }} className="mt-2 font-semibold text-accent-text underline underline-offset-4">
                  Envoyer une consigne à {chef.name}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
