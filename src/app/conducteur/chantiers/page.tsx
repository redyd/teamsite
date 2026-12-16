"use client";

import { useMemo, useState } from "react";
import { contacts, fmtDate, priorities, siteStatuses, TODAY, type Site, type Work } from "@/data/demo";
import { deleteWork, saveSite, saveTeam, saveWork, useGlobal } from "@/data/store";
import { computeAlerts, progress, siteAttention, siteTasks, siteTeams, teamMembers } from "@/data/supervision";
import { Badge, Button, Card, Field, inputCls, Item, List, PageHeader, Progress } from "@/components/ui";
import { Gantt } from "@/components/Gantt";

type WorkDraft = Omit<Work, "id"> & { id?: string };

function WorkForm({ site, initial, onDone }: { site: Site; initial: WorkDraft; onDone: () => void }) {
  const s = useGlobal();
  const [d, setD] = useState(initial);
  const set = (c: Partial<WorkDraft>) => setD((x) => ({ ...x, ...c }));
  return (
    <form
      className="grid gap-3 rounded-[var(--radius-card)] border-2 border-foreground bg-background p-4 sm:grid-cols-2"
      onSubmit={(e) => { e.preventDefault(); saveWork(d); onDone(); }}
    >
      <p className="font-display text-xl font-bold uppercase sm:col-span-2">{d.id ? "Modifier le travail" : "Nouveau travail"}</p>
      <Field label="Travail à réaliser"><input required value={d.title} onChange={(e) => set({ title: e.target.value })} className={inputCls} /></Field>
      <Field label="Phase">
        <select value={d.phase} onChange={(e) => set({ phase: e.target.value })} className={inputCls}>
          {site.phases.map((p) => <option key={p}>{p}</option>)}
        </select>
      </Field>
      <Field label="Début prévu"><input type="date" required value={d.start} onChange={(e) => set({ start: e.target.value })} className={inputCls} /></Field>
      <Field label="Fin prévue"><input type="date" required min={d.start} value={d.end} onChange={(e) => set({ end: e.target.value })} className={inputCls} /></Field>
      <Field label="Équipe">
        <select value={d.team} onChange={(e) => set({ team: e.target.value })} className={inputCls}>
          <option value="">À affecter</option>
          {s.teams.map((t) => <option key={t.id} value={t.id}>{t.name}{t.site !== site.id ? " (autre chantier)" : ""}</option>)}
        </select>
      </Field>
      <Field label="Priorité">
        <select value={d.priority} onChange={(e) => set({ priority: e.target.value as Work["priority"] })} className={inputCls}>
          {priorities.map((p) => <option key={p}>{p}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Matériel et matériaux nécessaires"><input value={d.materials} onChange={(e) => set({ materials: e.target.value })} placeholder="Ex. béton C25, coffrages, grue" className={inputCls} /></Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Remarques et instructions"><textarea rows={2} value={d.notes} onChange={(e) => set({ notes: e.target.value })} className={inputCls} /></Field>
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit">{d.id ? "Enregistrer" : "Ajouter au planning"}</Button>
        <Button secondary onClick={onDone}>Annuler</Button>
        {d.id && <Button secondary className="ml-auto" onClick={() => { if (confirm(`Supprimer « ${d.title} » du planning ?`)) { deleteWork(d.id!); onDone(); } }}>Supprimer</Button>}
      </div>
    </form>
  );
}

function SiteDetail({ site, onBack }: { site: Site; onBack: () => void }) {
  const s = useGlobal();
  const [editing, setEditing] = useState<WorkDraft | null>(null);
  const [phase, setPhase] = useState("");
  const teams = siteTeams(s, site.id);
  const others = s.teams.filter((t) => t.site !== site.id);
  const p = progress(siteTasks(s, site.id));
  const works = s.works.filter((w) => w.site === site.id);
  const upcoming = works.filter((w) => w.end >= TODAY).sort((a, b) => a.start.localeCompare(b.start));
  const teamLabel = (id: string) => s.teams.find((t) => t.id === id)?.name ?? "Équipe à affecter";
  const empty: WorkDraft = { site: site.id, phase: site.phases[0] ?? "", title: "", team: teams[0]?.id ?? "", start: TODAY, end: TODAY, priority: "Normale", materials: "", notes: "" };

  return (
    <div className="flex flex-col gap-4">
      <button type="button" onClick={onBack} className="self-start font-semibold text-accent-text underline underline-offset-4">← Tous les chantiers</button>
      <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
        <Card title={site.name}>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {[
              ["Adresse", site.address], ["Client", site.client],
              ["Chef de chantier", contacts.find((c) => c.id === site.manager)?.name ?? "—"],
              ["Dates", `${fmtDate(site.start)} → ${fmtDate(site.end)}`],
            ].map(([k, v]) => (
              <div key={k}><dt className="eyebrow text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          <Progress label="Avancement (tâches)" done={p.done} total={p.total} />
        </Card>
        <Card title="Statut et chef de chantier">
          <div className="flex flex-col gap-3">
            <Field label="Statut général">
              <select value={site.status} onChange={(e) => saveSite(site.id, { status: e.target.value as Site["status"] })} className={inputCls}>
                {siteStatuses.map((x) => <option key={x}>{x}</option>)}
              </select>
            </Field>
            <Field label="Chef de chantier responsable">
              <select value={site.manager} onChange={(e) => saveSite(site.id, { manager: e.target.value })} className={inputCls}>
                {contacts.filter((c) => c.role === "Chef de chantier").map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
          </div>
        </Card>
      </div>

      <Card title={`Équipes affectées (${teams.length})`}>
        {teams.length === 0 ? <p className="text-muted">Aucune équipe sur ce chantier.</p> : (
          <List>
            {teams.map((t) => {
              const tp = progress(s.tasks.filter((k) => k.team === t.id));
              return <Item key={t.id} title={t.name} meta={`${t.specialty} · ${teamMembers(s, t.id).length} ouvrier(s) · ${tp.done}/${tp.total} tâches terminées`} />;
            })}
          </List>
        )}
        {others.length > 0 && (
          <div className="mt-3 max-w-md">
            <Field label="Affecter une équipe à ce chantier">
              <select
                value=""
                onChange={(e) => {
                  const t = s.teams.find((x) => x.id === e.target.value);
                  if (t) saveTeam({ ...t, site: site.id }, teamMembers(s, t.id).map((w) => w.id));
                }}
                className={inputCls}
              >
                <option value="" disabled>Choisir une équipe…</option>
                {others.map((t) => <option key={t.id} value={t.id}>{t.name} ({s.sites.find((x) => x.id === t.site)?.name ?? "sans chantier"})</option>)}
              </select>
            </Field>
          </div>
        )}
      </Card>

      <Card title="Préparation des travaux">
        <div className="mb-4 flex flex-wrap items-end gap-3">
          <div>
            <p className="eyebrow mb-1.5 text-muted">Phases du chantier</p>
            <div className="flex flex-wrap gap-2">
              {site.phases.map((ph, i) => (
                <span key={ph} className="rounded-[var(--radius-badge)] border-2 border-foreground bg-background px-2 py-1 font-display text-[15px] font-bold uppercase">{i + 1}. {ph}</span>
              ))}
            </div>
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const name = phase.trim();
              if (name && !site.phases.includes(name)) saveSite(site.id, { phases: [...site.phases, name] });
              setPhase("");
            }}
          >
            <input value={phase} onChange={(e) => setPhase(e.target.value)} placeholder="Nouvelle phase" aria-label="Nouvelle phase" className={`${inputCls} w-44 py-2`} />
            <Button type="submit" secondary className="!px-3 !py-2 !text-[15px]">+ Phase</Button>
          </form>
          {!editing && <Button className="ml-auto" onClick={() => setEditing(empty)}>+ Ajouter un travail</Button>}
        </div>
        {editing && <div className="mb-4"><WorkForm key={editing.id ?? "new"} site={site} initial={editing} onDone={() => setEditing(null)} /></div>}
        <Gantt works={works} label={(w) => `${w.phase} · ${teamLabel(w.team)}`} onSelect={(w) => setEditing(w)} />
        <p className="mt-1 text-[13px] text-muted">Cliquez sur une barre pour modifier le travail.</p>
      </Card>

      <Card title="Travaux à venir">
        {upcoming.length === 0 ? <p className="text-muted">Rien de prévu.</p> : (
          <List>
            {upcoming.map((w) => (
              <li key={w.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{w.title} <span className="font-normal text-muted">· {w.phase}</span></p>
                  <p className="text-[15px] text-muted">{fmtDate(w.start)} → {fmtDate(w.end)} · {teamLabel(w.team)}</p>
                  {w.materials && <p className="text-[15px]">Matériel : {w.materials}</p>}
                  {w.notes && <p className="text-[15px] italic text-muted">« {w.notes} »</p>}
                </div>
                <div className="flex items-center gap-2">
                  <Badge>{w.priority}</Badge>
                  <button type="button" onClick={() => setEditing(w)} className="font-semibold text-accent-text underline underline-offset-4">Modifier</button>
                </div>
              </li>
            ))}
          </List>
        )}
      </Card>
    </div>
  );
}

export default function Chantiers() {
  const s = useGlobal();
  const [selected, setSelected] = useState<string | null>(null);
  const alerts = useMemo(() => computeAlerts(s), [s]);
  const site = s.sites.find((x) => x.id === selected);

  return (
    <>
      <PageHeader title="Chantiers" subtitle={`${s.sites.length} chantiers supervisés`} />
      {site ? <SiteDetail site={site} onBack={() => setSelected(null)} /> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {s.sites.map((x) => {
            const p = progress(siteTasks(s, x.id));
            const att = siteAttention(s, alerts, x.id);
            return (
              <Card key={x.id} className={att.needsAttention ? "!border-red-700 border-2" : ""}>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-[1.5rem] font-bold uppercase leading-[1.04]">{x.name}</h2>
                  <Badge>{x.status}</Badge>
                </div>
                <p className="mt-1 text-[15px] text-muted">{x.address} · Client : {x.client}</p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-[15px]">
                  <div><dt className="eyebrow text-muted">Chef de chantier</dt><dd>{contacts.find((c) => c.id === x.manager)?.name}</dd></div>
                  <div><dt className="eyebrow text-muted">Équipes</dt><dd>{siteTeams(s, x.id).map((t) => t.name).join(", ") || "Aucune"}</dd></div>
                  <div><dt className="eyebrow text-muted">Début</dt><dd>{fmtDate(x.start)}</dd></div>
                  <div><dt className="eyebrow text-muted">Fin prévue</dt><dd>{fmtDate(x.end)}</dd></div>
                </dl>
                <Progress label="Avancement" done={p.done} total={p.total} hint={p.total ? undefined : "Pas encore de tâches"} />
                {att.needsAttention && <p className="font-semibold text-red-700">⚠ {att.high} alerte(s) haute(s) · {att.late} tâche(s) en retard</p>}
                <Button className="mt-3" onClick={() => setSelected(x.id)}>Voir le détail</Button>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
