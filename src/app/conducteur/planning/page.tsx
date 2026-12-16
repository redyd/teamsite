"use client";

import { useState } from "react";
import { fmtDate, isLate, priorities, taskStatuses, TODAY, type Task } from "@/data/demo";
import { saveTask, useGlobal } from "@/data/store";
import { progress, teamMembers, teamSite } from "@/data/supervision";
import { Badge, Button, Card, Field, inputCls, PageHeader, Progress, Stat, Table } from "@/components/ui";
import { Gantt } from "@/components/Gantt";

type Draft = Omit<Task, "id"> & { id?: string };

function TaskForm({ initial, onDone }: { initial: Draft; onDone: () => void }) {
  const s = useGlobal();
  const [d, setD] = useState(initial);
  const set = (c: Partial<Draft>) => setD((x) => ({ ...x, ...c }));
  const members = teamMembers(s, d.team);
  return (
    <form
      className="mb-6 grid gap-3 rounded-[var(--radius-card)] border-2 border-foreground bg-surface p-5 shadow-[6px_6px_0_#242423] sm:grid-cols-2 lg:grid-cols-3"
      onSubmit={(e) => {
        e.preventDefault();
        saveTask({ ...d, blockedReason: d.status === "Bloqué" ? d.blockedReason || "Signalé par le conducteur" : undefined });
        onDone();
      }}
    >
      <p className="font-display text-2xl font-bold uppercase sm:col-span-2 lg:col-span-3">{d.id ? "Modifier la tâche" : "Nouvelle tâche"}</p>
      <Field label="Titre"><input required value={d.title} onChange={(e) => set({ title: e.target.value })} className={inputCls} /></Field>
      <Field label="Équipe">
        <select required value={d.team} onChange={(e) => set({ team: e.target.value, assignee: "" })} className={inputCls}>
          {s.sites.map((x) => (
            <optgroup key={x.id} label={x.name}>
              {s.teams.filter((t) => t.site === x.id).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field label="Attribuée à">
        <select value={d.assignee} onChange={(e) => set({ assignee: e.target.value })} className={inputCls}>
          <option value="">Toute l&apos;équipe</option>
          {members.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
        </select>
      </Field>
      <Field label="Priorité">
        <select value={d.priority} onChange={(e) => set({ priority: e.target.value as Task["priority"] })} className={inputCls}>
          {priorities.map((p) => <option key={p}>{p}</option>)}
        </select>
      </Field>
      <Field label="Échéance"><input type="date" required value={d.deadline} onChange={(e) => set({ deadline: e.target.value })} className={inputCls} /></Field>
      <Field label="Statut">
        <select value={d.status} onChange={(e) => set({ status: e.target.value as Task["status"] })} className={inputCls}>
          {taskStatuses.map((x) => <option key={x}>{x}</option>)}
        </select>
      </Field>
      <Field label="Zone"><input value={d.zone} onChange={(e) => set({ zone: e.target.value })} className={inputCls} /></Field>
      <Field label="Heure"><input type="time" value={d.time} onChange={(e) => set({ time: e.target.value })} className={inputCls} /></Field>
      <Field label="Description"><input value={d.description} onChange={(e) => set({ description: e.target.value })} className={inputCls} /></Field>
      <div className="flex gap-3 sm:col-span-2 lg:col-span-3">
        <Button type="submit">{d.id ? "Enregistrer" : "Créer la tâche"}</Button>
        <Button secondary onClick={onDone}>Annuler</Button>
      </div>
    </form>
  );
}

export default function Planning() {
  const s = useGlobal();
  const [site, setSite] = useState("all");
  const [team, setTeam] = useState("all");
  const [only, setOnly] = useState<"all" | "late" | "blocked">("all");
  const [editing, setEditing] = useState<Draft | null>(null);

  const siteName = (id: string) => s.sites.find((x) => x.id === id)?.name ?? "—";
  const teamName = (id: string) => s.teams.find((t) => t.id === id)?.name ?? "—";
  const inScope = s.tasks.filter((t) => (site === "all" || teamSite(s, t.team) === site) && (team === "all" || t.team === team));
  const shown = inScope
    .filter((t) => only === "all" || (only === "late" ? isLate(t) : t.status === "Bloqué"))
    .sort((a, b) => (a.deadline ?? "9").localeCompare(b.deadline ?? "9"));
  const p = progress(inScope);
  const works = s.works.filter((w) => (site === "all" || w.site === site) && (team === "all" || w.team === team));
  const firstTeam = team !== "all" ? team : s.teams.find((t) => site === "all" || t.site === site)?.id ?? "";

  return (
    <>
      <PageHeader title="Planning et travaux" subtitle={`${s.tasks.length} tâches sur ${s.sites.length} chantiers`} />
      {editing && <TaskForm key={editing.id ?? "new"} initial={editing} onDone={() => setEditing(null)} />}

      <div className="mb-4 flex flex-wrap items-end gap-3">
        <Field label="Chantier">
          <select value={site} onChange={(e) => { setSite(e.target.value); setTeam("all"); }} className={inputCls}>
            <option value="all">Tous les chantiers</option>
            {s.sites.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </Field>
        <Field label="Équipe">
          <select value={team} onChange={(e) => setTeam(e.target.value)} className={inputCls}>
            <option value="all">Toutes les équipes</option>
            {s.teams.filter((t) => site === "all" || t.site === site).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </Field>
        <Field label="Afficher">
          <select value={only} onChange={(e) => setOnly(e.target.value as typeof only)} className={inputCls}>
            <option value="all">Toutes les tâches</option>
            <option value="late">En retard</option>
            <option value="blocked">Bloquées</option>
          </select>
        </Field>
        {!editing && firstTeam && (
          <Button className="ml-auto" onClick={() => setEditing({ title: "", description: "", team: firstTeam, assignee: "", zone: "", time: "08:00", status: "À faire", materials: [], priority: "Normale", deadline: TODAY })}>
            + Créer une tâche
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Avancement global" value={`${p.pct} %`} hint={`${p.done}/${p.total} terminées`} />
        <Stat label="En cours" value={inScope.filter((t) => t.status === "En cours").length} />
        <Stat label="En retard" value={inScope.filter(isLate).length} hint="échéance dépassée" />
        <Stat label="Bloquées" value={inScope.filter((t) => t.status === "Bloqué").length} />
      </div>

      <Card title={`Tâches (${shown.length})`} className="mt-4">
        <Progress label="Avancement de la sélection" done={p.done} total={p.total} />
        <Table
          head={["Tâche", "Chantier", "Équipe", "Priorité", "Échéance", "Statut", ""]}
          rows={shown.map((t) => [
            <span key="t" className="font-semibold">{t.title}{t.blockedReason && t.status === "Bloqué" && <span className="block text-[13px] font-normal text-red-700">⚠ {t.blockedReason}</span>}</span>,
            siteName(teamSite(s, t.team)),
            teamName(t.team),
            <Badge key="p">{t.priority ?? "Normale"}</Badge>,
            <span key="d" className={isLate(t) ? "font-semibold text-red-700" : ""}>{t.deadline ? fmtDate(t.deadline) : "—"}{isLate(t) && " · retard"}</span>,
            <Badge key="s">{t.status}</Badge>,
            <button key="e" type="button" onClick={() => { setEditing({ priority: "Normale", deadline: TODAY, ...t }); scrollTo({ top: 0 }); }} className="font-semibold text-accent-text underline underline-offset-4">Modifier</button>,
          ])}
        />
      </Card>

      <Card title="Planning des travaux" className="mt-4">
        <Gantt works={works} label={(w) => `${siteName(w.site)} · ${w.team ? teamName(w.team) : "équipe à affecter"}`} />
        <p className="mt-1 text-[13px] text-muted">Les travaux se préparent depuis la fiche de chaque chantier.</p>
      </Card>
    </>
  );
}
