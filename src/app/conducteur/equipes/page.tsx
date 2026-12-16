"use client";

import { useState } from "react";
import { isPresent, type Team } from "@/data/demo";
import { deleteTeam, saveTeam, useGlobal } from "@/data/store";
import { progress, teamAvailability, teamMembers } from "@/data/supervision";
import { Badge, Button, Card, Field, inputCls, PageHeader, Progress } from "@/components/ui";

type Draft = Omit<Team, "id"> & { id?: string; members: string[] };

function TeamForm({ initial, onDone }: { initial: Draft; onDone: () => void }) {
  const s = useGlobal();
  const [d, setD] = useState(initial);
  const set = (c: Partial<Draft>) => setD((x) => ({ ...x, ...c }));
  const toggle = (id: string) => set({ members: d.members.includes(id) ? d.members.filter((m) => m !== id) : [...d.members, id] });
  const teamOf = (id: string) => s.teams.find((t) => t.id === id)?.name;
  // Ouvriers proposés : membres actuels d'abord, puis disponibles, puis ceux d'autres équipes.
  const candidates = [...s.workers].sort((a, b) => {
    const rank = (w: typeof a) => (d.members.includes(w.id) ? 0 : !w.team ? 1 : 2);
    return rank(a) - rank(b);
  });

  return (
    <form
      className="grid gap-3 rounded-[var(--radius-card)] border-2 border-foreground bg-surface p-5 shadow-[6px_6px_0_#242423] sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const { members, ...team } = d;
        const leader = members.includes(team.leader) ? team.leader : members[0] ?? "";
        saveTeam({ ...team, leader }, members);
        onDone();
      }}
    >
      <p className="font-display text-2xl font-bold uppercase sm:col-span-2">{d.id ? `Modifier ${initial.name}` : "Nouvelle équipe"}</p>
      <Field label="Nom de l'équipe"><input required value={d.name} onChange={(e) => set({ name: e.target.value })} className={inputCls} /></Field>
      <Field label="Spécialité"><input required value={d.specialty} onChange={(e) => set({ specialty: e.target.value })} placeholder="Ex. Plomberie" className={inputCls} /></Field>
      <Field label="Chantier">
        <select required value={d.site} onChange={(e) => set({ site: e.target.value })} className={inputCls}>
          {s.sites.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </Field>
      <Field label="Chef d'équipe">
        <select value={d.leader} onChange={(e) => set({ leader: e.target.value })} className={inputCls}>
          <option value="">Choisir parmi les membres…</option>
          {s.workers.filter((w) => d.members.includes(w.id)).map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
        </select>
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="eyebrow mb-1.5 text-muted">Ouvriers ({d.members.length} sélectionnés)</legend>
        <div className="grid max-h-64 gap-1 overflow-y-auto rounded-[var(--radius-btn)] border-[1.5px] border-border bg-background p-2 sm:grid-cols-2 lg:grid-cols-3">
          {candidates.map((w) => (
            <label key={w.id} className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 hover:bg-surface">
              <input type="checkbox" checked={d.members.includes(w.id)} onChange={() => toggle(w.id)} className="size-4 accent-[#242423]" />
              <span className="min-w-0">
                <span className="block truncate font-medium">{w.name}</span>
                <span className="block truncate text-[13px] text-muted">
                  {w.trade} · {!w.team ? "disponible" : w.team === d.id ? "membre" : teamOf(w.team)}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex gap-3 sm:col-span-2">
        <Button type="submit">{d.id ? "Enregistrer" : "Créer l'équipe"}</Button>
        <Button secondary onClick={onDone}>Annuler</Button>
      </div>
    </form>
  );
}

export default function Equipes() {
  const s = useGlobal();
  const [editing, setEditing] = useState<Draft | null>(null);
  const [site, setSite] = useState("all");
  const [leader, setLeader] = useState("all");
  const [status, setStatus] = useState("all");
  const name = (id: string) => s.workers.find((w) => w.id === id)?.name ?? "—";
  const leaders = [...new Set(s.teams.map((t) => t.leader).filter(Boolean))];
  const shown = s.teams.filter((t) =>
    (site === "all" || t.site === site) && (leader === "all" || t.leader === leader) && (status === "all" || teamAvailability(s, t.id).status === status),
  );
  const free = s.workers.filter((w) => !w.team);

  return (
    <>
      <PageHeader title="Équipes" subtitle={`${s.teams.length} équipes · ${s.workers.length - free.length} ouvriers affectés · ${free.length} disponibles`} />
      {editing ? (
        <div className="mb-6"><TeamForm key={editing.id ?? "new"} initial={editing} onDone={() => setEditing(null)} /></div>
      ) : (
        <div className="mb-6 flex flex-wrap items-end gap-3">
          <Field label="Chantier">
            <select value={site} onChange={(e) => setSite(e.target.value)} className={inputCls}>
              <option value="all">Tous les chantiers</option>
              {s.sites.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </Field>
          <Field label="Chef d'équipe">
            <select value={leader} onChange={(e) => setLeader(e.target.value)} className={inputCls}>
              <option value="all">Tous</option>
              {leaders.map((l) => <option key={l} value={l}>{name(l)}</option>)}
            </select>
          </Field>
          <Field label="Statut">
            <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls}>
              <option value="all">Tous</option>
              <option>Affectée</option>
              <option>Disponible</option>
            </select>
          </Field>
          <Button className="ml-auto" onClick={() => setEditing({ name: "", specialty: "", site: site === "all" ? s.sites[0].id : site, leader: "", members: [] })}>
            + Créer une équipe
          </Button>
        </div>
      )}

      {shown.length === 0 && <p className="text-muted">Aucune équipe ne correspond aux filtres.</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        {shown.map((t) => {
          const members = teamMembers(s, t.id);
          const av = teamAvailability(s, t.id);
          const p = progress(s.tasks.filter((k) => k.team === t.id));
          return (
            <Card key={t.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[1.5rem] font-bold uppercase leading-[1.04]">{t.name}</h2>
                  <p className="text-[15px] text-muted">{t.specialty} · {s.sites.find((x) => x.id === t.site)?.name ?? "Sans chantier"}</p>
                </div>
                <Badge>{av.status}</Badge>
              </div>
              <p className="mt-2 text-[15px]">Chef d&apos;équipe : <strong>{name(t.leader)}</strong> · {members.filter(isPresent).length}/{members.length} présents · {av.open} tâche(s) ouverte(s)</p>
              <Progress label="Avancement des tâches" done={p.done} total={p.total} hint={p.total ? undefined : "Aucune tâche"} />
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {members.map((w) => (
                  <li key={w.id} className={`rounded-[var(--radius-badge)] border-[1.5px] px-2 py-0.5 text-[13px] ${isPresent(w) ? "border-emerald-800 text-emerald-800" : "border-border text-muted"}`}>
                    {w.name} · {w.trade}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-3">
                <Button secondary onClick={() => { setEditing({ ...t, members: members.map((w) => w.id) }); scrollTo({ top: 0 }); }}>Modifier</Button>
                <Button
                  secondary
                  onClick={() => {
                    if (confirm(`Supprimer l'équipe « ${t.name} » ?\n\nSes ${members.length} ouvriers deviendront disponibles et ses ${s.tasks.filter((k) => k.team === t.id).length} tâche(s) seront supprimées.`)) deleteTeam(t.id);
                  }}
                >
                  Supprimer
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {free.length > 0 && (
        <Card title={`Ouvriers disponibles (${free.length})`} className="mt-6">
          <p className="text-[15px]">{free.map((w) => `${w.name} (${w.trade})`).join(" · ")}</p>
        </Card>
      )}
    </>
  );
}
