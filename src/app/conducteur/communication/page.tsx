"use client";

import { useState } from "react";
import { contacts, fmtDate, TODAY, type Meeting } from "@/data/demo";
import { saveMeeting, sendConv, useGlobal } from "@/data/store";
import { ChatThread, Composer } from "@/components/Chat";
import { Button, Card, Field, inputCls, PageHeader } from "@/components/ui";

const kinds = [
  { kind: "annonce", label: "Annonces générales" },
  { kind: "direct", label: "Conversations individuelles" },
  { kind: "site", label: "Discussions par chantier" },
] as const;

type Draft = Omit<Meeting, "id"> & { id?: string };

function MeetingForm({ initial, onDone }: { initial: Draft; onDone: () => void }) {
  const s = useGlobal();
  const [d, setD] = useState(initial);
  const set = (c: Partial<Draft>) => setD((x) => ({ ...x, ...c }));
  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); saveMeeting(d); onDone(); }}>
      <Field label="Objet"><input required value={d.title} onChange={(e) => set({ title: e.target.value })} className={inputCls} /></Field>
      <Field label="Chantier concerné">
        <select value={d.site} onChange={(e) => set({ site: e.target.value })} className={inputCls}>
          <option value="">Tous les chantiers</option>
          {s.sites.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </Field>
      <Field label="Date"><input type="date" required value={d.date} onChange={(e) => set({ date: e.target.value })} className={inputCls} /></Field>
      <Field label="Heure"><input type="time" required value={d.time} onChange={(e) => set({ time: e.target.value })} className={inputCls} /></Field>
      <fieldset className="sm:col-span-2">
        <legend className="eyebrow mb-1.5 text-muted">Participants</legend>
        <div className="flex flex-wrap gap-2">
          {contacts.map((c) => {
            const on = d.participants.includes(c.id);
            return (
              <label key={c.id} className={`cursor-pointer rounded-[var(--radius-btn)] border-2 px-3 py-1.5 text-[15px] ${on ? "border-foreground bg-accent font-semibold" : "border-border bg-background"}`}>
                <input type="checkbox" className="sr-only" checked={on} onChange={() => set({ participants: on ? d.participants.filter((p) => p !== c.id) : [...d.participants, c.id] })} />
                {c.name}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="sm:col-span-2"><Field label="Ordre du jour"><textarea rows={2} value={d.agenda} onChange={(e) => set({ agenda: e.target.value })} className={inputCls} /></Field></div>
      <Field label="Notes"><textarea rows={3} value={d.notes} onChange={(e) => set({ notes: e.target.value })} className={inputCls} /></Field>
      <Field label="Décisions prises"><textarea rows={3} value={d.decisions} onChange={(e) => set({ decisions: e.target.value })} className={inputCls} /></Field>
      <div className="flex gap-3 sm:col-span-2">
        <Button type="submit">{d.id ? "Enregistrer" : "Planifier la réunion"}</Button>
        <Button secondary onClick={onDone}>Annuler</Button>
      </div>
    </form>
  );
}

export default function Communication() {
  const s = useGlobal();
  const [active, setActive] = useState("d-k1");
  const [editing, setEditing] = useState<Draft | null>(null);
  const conv = s.conversations.find((c) => c.id === active)!;
  const msgs = (id: string) => s.convMessages.filter((m) => m.conv === id);
  const who = (ids: string[]) => ids.map((id) => contacts.find((c) => c.id === id)?.name).join(", ");
  const subtitle = conv.kind === "direct" ? contacts.find((c) => c.id === conv.contact)?.role : conv.kind === "site" ? "Discussion du chantier" : "Visible par tous les chefs de chantier";

  return (
    <>
      <PageHeader title="Communication" subtitle="Échanges avec les chefs de chantier, collègues et responsables" />
      <div className="grid gap-4 lg:grid-cols-[19rem_1fr]">
        <nav aria-label="Conversations" className="card-surface flex min-w-0 flex-col gap-4 p-4 lg:max-h-[75vh] lg:overflow-y-auto">
          {kinds.map((k) => (
            <div key={k.kind}>
              <p className="eyebrow mb-1 text-muted">{k.label}</p>
              <ul>
                {s.conversations.filter((c) => c.kind === k.kind).map((c) => {
                  const last = msgs(c.id).at(-1);
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setActive(c.id)}
                        aria-current={c.id === active}
                        className={`w-full rounded-[var(--radius-btn)] px-3 py-2 text-left ${c.id === active ? "bg-accent" : "hover:bg-background"}`}
                      >
                        <span className="block truncate font-semibold">{c.title}</span>
                        <span className="block truncate text-[13px] text-muted">{last ? `${last.author.split(" ")[0]} : ${last.text || "pièce jointe"}` : "Aucun message"}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <Card title={conv.title} className="min-w-0">
          <p className="-mt-2 mb-4 text-[15px] text-muted">{subtitle}</p>
          <div className="mb-4 max-h-[50vh] overflow-y-auto pr-1">
            <ChatThread messages={msgs(conv.id)} me="Thomas" empty="Pas encore de message. Écrivez le premier." />
          </div>
          <Composer
            onSend={(text, att) => sendConv(conv.id, "Thomas", text, att)}
            placeholder={conv.kind === "annonce" ? "Annonce à tous les chefs de chantier…" : `Message à ${conv.title}…`}
          />
        </Card>
      </div>

      <Card title="Réunions et coordination" className="mt-6">
        {editing ? (
          <MeetingForm key={editing.id ?? "new"} initial={editing} onDone={() => setEditing(null)} />
        ) : (
          <Button className="mb-4" onClick={() => setEditing({ title: "", date: TODAY, time: "08:00", site: "", participants: [], agenda: "", notes: "", decisions: "" })}>
            + Ajouter une réunion
          </Button>
        )}
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {[...s.meetings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((m) => (
            <li key={m.id} className="rounded-[var(--radius-card)] border-2 border-foreground bg-background p-4">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-text">{fmtDate(m.date)} · {m.time} · {s.sites.find((x) => x.id === m.site)?.name ?? "Tous les chantiers"}</p>
              <p className="font-display text-xl font-bold uppercase">{m.title}</p>
              <p className="text-[15px] text-muted">Participants : {who(m.participants) || "—"}</p>
              {m.agenda && <p className="mt-2 text-[15px]"><strong>Ordre du jour :</strong> {m.agenda}</p>}
              {m.notes && <p className="mt-1 text-[15px]"><strong>Notes :</strong> {m.notes}</p>}
              {m.decisions && <p className="mt-1 text-[15px]"><strong>Décisions :</strong> {m.decisions}</p>}
              <button type="button" onClick={() => setEditing(m)} className="mt-2 font-semibold text-accent-text underline underline-offset-4">
                {m.notes || m.decisions ? "Modifier" : "Compléter le compte rendu"}
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
