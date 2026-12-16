"use client";

import { useState } from "react";
import { byId, taskStatuses, teamName, zones, type Task, type TaskStatus } from "@/data/demo";
import { saveTask, setTaskStatus, useDemo } from "@/data/store";
import { Button, Card, Field, inputCls, PageHeader } from "@/components/ui";

type Draft = Omit<Task, "id"> & { id?: string };
const empty: Draft = { title: "", description: "", team: "go", assignee: "", zone: zones[0], time: "08:00", status: "À faire", materials: [] };

function TaskForm({ initial, onDone }: { initial: Draft; onDone: () => void }) {
  const { workers, teams } = useDemo();
  const [d, setD] = useState(initial);
  const set = (changes: Partial<Draft>) => setD((x) => ({ ...x, ...changes }));
  return (
    <Card title={d.id ? "Modifier la tâche" : "Nouvelle tâche"}>
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => { e.preventDefault(); saveTask(d); onDone(); }}
      >
        <Field label="Titre"><input required value={d.title} onChange={(e) => set({ title: e.target.value })} className={inputCls} /></Field>
        <Field label="Zone">
          <select value={d.zone} onChange={(e) => set({ zone: e.target.value })} className={inputCls}>
            {zones.map((z) => <option key={z}>{z}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Description"><textarea rows={2} value={d.description} onChange={(e) => set({ description: e.target.value })} className={inputCls} /></Field>
        </div>
        <Field label="Équipe">
          {/* changer d'équipe retire l'ouvrier choisi s'il n'en fait pas partie */}
          <select value={d.team} onChange={(e) => set({ team: e.target.value, assignee: "" })} className={inputCls}>
            {teams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </Field>
        <Field label="Attribuer à">
          <select value={d.assignee} onChange={(e) => set({ assignee: e.target.value })} className={inputCls}>
            <option value="">Toute l&apos;équipe</option>
            {workers.filter((w) => w.team === d.team).map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
          </select>
        </Field>
        <Field label="Heure"><input type="time" value={d.time} onChange={(e) => set({ time: e.target.value })} className={inputCls} /></Field>
        <Field label="Statut">
          <select value={d.status} onChange={(e) => set({ status: e.target.value as Task["status"] })} className={inputCls}>
            {taskStatuses.map((st) => <option key={st}>{st}</option>)}
          </select>
        </Field>
        <div className="flex gap-3 sm:col-span-2">
          <Button type="submit">{d.id ? "Enregistrer" : "Ajouter la tâche"}</Button>
          <Button secondary onClick={onDone}>Annuler</Button>
        </div>
      </form>
    </Card>
  );
}

// Ordre des colonnes du tableau, façon Jira (le bloqué avant le terminé).
const columns: { status: TaskStatus; accent: string }[] = [
  { status: "À faire", accent: "border-t-muted" },
  { status: "En cours", accent: "border-t-accent" },
  { status: "Bloqué", accent: "border-t-red-700" },
  { status: "Terminé", accent: "border-t-emerald-800" },
];

const initials = (name: string) => name.split(" ").map((x) => x[0]).join("").slice(0, 2);
const shortName = (name: string) => name.replace(/ (\S)\S*$/, " $1.");

function TaskCard({ task: t, onEdit }: { task: Task; onEdit: () => void }) {
  const { workers, teams } = useDemo();
  const col = columns.findIndex((c) => c.status === t.status);
  const move = (dir: -1 | 1) => setTaskStatus(t.id, columns[col + dir].status, t.blockedReason);
  const assignee = t.assignee ? byId(workers, t.assignee) : null;
  return (
    <article
      draggable
      onDragStart={(e) => { e.dataTransfer.setData("text/plain", t.id); e.dataTransfer.effectAllowed = "move"; }}
      className="cursor-grab rounded-[var(--radius-btn)] border-[1.5px] border-border bg-background p-3 shadow-[3px_3px_0_#b6c3bc] active:cursor-grabbing"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">{teamName(teams, t.team)}</span>
        <span className="font-mono text-[11px] font-semibold text-muted">{t.time}</span>
      </div>
      {/* comme sur Jira : cliquer sur le titre ouvre la tâche */}
      <button type="button" onClick={onEdit} title="Modifier la tâche" className="mt-1.5 text-left font-semibold leading-snug text-foreground hover:underline">{t.title}</button>
      <p className="text-[14px] text-muted">{t.zone}</p>
      {t.status === "Bloqué" && t.blockedReason && (
        <p className="mt-2 rounded-[var(--radius-badge)] bg-red-700 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-white">Bloqué : {t.blockedReason}</p>
      )}
      <div className="mt-3 flex items-center gap-2">
        <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full font-display text-[13px] font-bold ${assignee ? "bg-foreground text-ivory" : "border-2 border-dashed border-muted text-muted"}`}>
          {assignee ? initials(assignee.name) : "?"}
        </span>
        <select
          aria-label={`Attribuer ${t.title}`}
          value={t.assignee}
          onChange={(e) => saveTask({ ...t, assignee: e.target.value })}
          className={`${inputCls} min-w-0 py-1 text-[14px]`}
        >
          <option value="">Toute l&apos;équipe</option>
          {workers.filter((w) => w.team === t.team).map((w) => <option key={w.id} value={w.id}>{shortName(w.name)}</option>)}
        </select>
      </div>
      <div className="mt-2 flex justify-between">
        <button type="button" disabled={col === 0} onClick={() => move(-1)} aria-label={`Déplacer ${t.title} vers ${columns[col - 1]?.status}`} className="px-1 font-display text-[13px] font-bold uppercase text-muted hover:text-foreground disabled:invisible">← {columns[col - 1]?.status}</button>
        <button type="button" disabled={col === columns.length - 1} onClick={() => move(1)} aria-label={`Déplacer ${t.title} vers ${columns[col + 1]?.status}`} className="px-1 font-display text-[13px] font-bold uppercase text-muted hover:text-foreground disabled:invisible">{columns[col + 1]?.status} →</button>
      </div>
    </article>
  );
}

export default function Planning() {
  const s = useDemo();
  const [editing, setEditing] = useState<Draft | null>(null);
  const [team, setTeam] = useState<string>("all");
  const [over, setOver] = useState<TaskStatus | null>(null); // colonne survolée pendant un glisser-déposer
  const visible = s.tasks.filter((t) => team === "all" || t.team === team).sort((a, b) => a.time.localeCompare(b.time));

  return (
    <>
      <PageHeader title="Planning et tâches" subtitle="Glissez une carte pour changer son statut, attribuez-la depuis la carte, cliquez sur son titre pour la modifier" />
      <div className="flex flex-col gap-4">
        {editing && <TaskForm key={editing.id ?? "new"} initial={editing} onDone={() => setEditing(null)} />}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="radiogroup" aria-label="Filtrer par équipe" className="flex flex-wrap gap-2">
            {[{ id: "all", name: "Toutes les équipes" }, ...s.teams].map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={team === t.id}
                onClick={() => setTeam(t.id)}
                className={`rounded-[var(--radius-btn)] border-2 px-3 py-1.5 font-display text-[15px] font-bold uppercase ${
                  team === t.id ? "border-foreground bg-foreground text-ivory" : "border-border text-foreground hover:border-foreground"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
          {!editing && <Button onClick={() => setEditing({ ...empty, team: team === "all" ? empty.team : team })}>+ Ajouter une tâche</Button>}
        </div>
        <div className="grid auto-cols-[minmax(13.5rem,1fr)] grid-flow-col gap-4 overflow-x-auto pb-2">
          {columns.map(({ status, accent }) => {
            const cards = visible.filter((t) => t.status === status);
            return (
              <section
                key={status}
                aria-label={`Colonne ${status}`}
                onDragOver={(e) => { e.preventDefault(); setOver(status); }}
                onDragLeave={() => setOver((o) => (o === status ? null : o))}
                onDrop={(e) => {
                  e.preventDefault();
                  setOver(null);
                  const t = s.tasks.find((x) => x.id === e.dataTransfer.getData("text/plain"));
                  if (t && t.status !== status) setTaskStatus(t.id, status, t.blockedReason);
                }}
                className={`flex max-h-[75vh] min-h-64 flex-col gap-3 rounded-[var(--radius-card)] border-[1.5px] border-t-[5px] p-3 transition-colors ${accent} ${
                  over === status ? "border-foreground bg-surface-hover" : "border-border bg-surface"
                }`}
              >
                <h2 className="flex items-center justify-between font-display text-[18px] font-bold uppercase text-foreground">
                  {status}
                  <span className="rounded-[var(--radius-badge)] bg-background px-2 font-mono text-[13px]">{cards.length}</span>
                </h2>
                {/* la liste défile dans la colonne : le haut de chaque colonne reste une zone de dépôt visible */}
                <div className="-mr-1 flex flex-1 flex-col gap-3 overflow-y-auto pr-1 pb-1">
                  {cards.map((t) => <TaskCard key={t.id} task={t} onEdit={() => setEditing(t)} />)}
                  {cards.length === 0 && <p className="py-6 text-center text-[14px] text-muted">Déposez une tâche ici</p>}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
