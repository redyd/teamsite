"use client";

import { useState } from "react";
import { byId, taskStatuses, teams, zones, type Task } from "@/data/demo";
import { saveTask, setTaskStatus, useDemo } from "@/data/store";
import { Badge, Button, Card, Field, inputCls, PageHeader, Table } from "@/components/ui";

type Draft = Omit<Task, "id"> & { id?: string };
const empty: Draft = { title: "", description: "", team: "go", assignee: "", zone: zones[0], time: "08:00", status: "À faire", materials: [] };

function TaskForm({ initial, onDone }: { initial: Draft; onDone: () => void }) {
  const { workers } = useDemo();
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

export default function Planning() {
  const s = useDemo();
  const [editing, setEditing] = useState<Draft | null>(null);
  return (
    <>
      <PageHeader title="Planning et tâches" subtitle="Tâches du jour par équipe" />
      <div className="flex flex-col gap-4">
        {editing ? (
          <TaskForm key={editing.id ?? "new"} initial={editing} onDone={() => setEditing(null)} />
        ) : (
          <div><Button onClick={() => setEditing(empty)}>+ Ajouter une tâche</Button></div>
        )}
        {teams.map((team) => (
          <Card key={team.id} title={team.name}>
            <Table
              head={["Heure", "Tâche", "Zone", "Assigné à", "Statut", ""]}
              rows={s.tasks.filter((t) => t.team === team.id).sort((a, b) => a.time.localeCompare(b.time)).map((t) => [
                t.time,
                <div key="t"><p className="font-semibold">{t.title}</p>{t.status === "Bloqué" && t.blockedReason && <Badge>{`Bloqué : ${t.blockedReason}`}</Badge>}</div>,
                t.zone,
                t.assignee ? byId(s.workers, t.assignee).name : "Toute l'équipe",
                <select key="s" aria-label={`Statut de ${t.title}`} value={t.status} onChange={(e) => setTaskStatus(t.id, e.target.value as Task["status"], t.blockedReason)} className={`${inputCls} min-w-32 py-1.5`}>
                  {taskStatuses.map((st) => <option key={st}>{st}</option>)}
                </select>,
                <button key="e" type="button" onClick={() => setEditing(t)} className="font-semibold text-accent-text underline underline-offset-4">Modifier</button>,
              ])}
            />
          </Card>
        ))}
      </div>
    </>
  );
}
