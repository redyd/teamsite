"use client";

import { useState } from "react";
import { contacts, fmtDate, TODAY, type Meeting } from "@/data/demo";
import { saveMeeting, sendConv, useGlobal } from "@/data/store";
import { Avatar, ChatThread, Composer } from "@/components/Chat";
import { Badge, Button, Card, Field, inputCls, PageHeader } from "@/components/ui";

const kinds = [
  { kind: "annonce", label: "Annonces générales" },
  { kind: "direct", label: "Messages directs" },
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
  const [section, setSection] = useState<"chat" | "meetings">("chat");
  const [active, setActive] = useState("d-k1");
  const [editing, setEditing] = useState<Draft | null>(null);
  const conv = s.conversations.find((c) => c.id === active)!;
  const msgs = (id: string) => s.convMessages.filter((m) => m.conv === id);
  const who = (ids: string[]) => ids.map((id) => contacts.find((c) => c.id === id)?.name).join(", ");
  const subtitle =
    conv.kind === "direct"
      ? contacts.find((c) => c.id === conv.contact)?.role
      : conv.kind === "site"
        ? "Discussion du chantier"
        : "Visible par tous les chefs de chantier";
  const badge = conv.kind === "direct" ? "Message privé" : conv.kind === "site" ? "Chantier" : "Annonce";

  return (
    <>
      <PageHeader title="Messagerie" subtitle="Échanges avec les chefs de chantier, collègues et réunions" />

      <div role="tablist" aria-label="Vue" className="mb-5 grid max-w-md grid-cols-2 gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={section === "chat"}
          onClick={() => setSection("chat")}
          className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-btn)] border-2 px-4 font-display text-[17px] font-bold uppercase tracking-[0.03em] transition-colors ${
            section === "chat"
              ? "border-obsidian bg-obsidian text-accent"
              : "border-border bg-surface text-foreground hover:border-foreground"
          }`}
        >
          <span>Conversations</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={section === "meetings"}
          onClick={() => setSection("meetings")}
          className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-btn)] border-2 px-4 font-display text-[17px] font-bold uppercase tracking-[0.03em] transition-colors ${
            section === "meetings"
              ? "border-obsidian bg-obsidian text-accent"
              : "border-border bg-surface text-foreground hover:border-foreground"
          }`}
        >
          <span>Réunions</span>
          <span className={`rounded-[var(--radius-badge)] px-1.5 py-0.5 font-mono text-[11px] ${section === "meetings" ? "bg-accent text-obsidian" : "bg-background text-muted"}`}>
            {s.meetings.length}
          </span>
        </button>
      </div>

      {section === "chat" ? (
        <div className="grid gap-4 lg:grid-cols-[21rem_1fr]">
          <nav
            aria-label="Conversations"
            className="card-surface flex min-w-0 flex-col gap-5 p-4 lg:h-[calc(100vh-20rem)] lg:min-h-[30rem] lg:overflow-y-auto"
          >
            {kinds.map((k) => (
              <div key={k.kind}>
                <p className="eyebrow mb-2 text-muted">{k.label}</p>
                <ul className="space-y-1">
                  {s.conversations.filter((c) => c.kind === k.kind).map((c) => {
                    const list = msgs(c.id);
                    const last = list.at(-1);
                    const isActive = c.id === active;
                    return (
                      <li key={c.id}>
                        <button
                          type="button"
                          onClick={() => setActive(c.id)}
                          aria-current={isActive || undefined}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-btn)] border-2 px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "border-foreground bg-accent text-foreground"
                              : "border-transparent hover:bg-background"
                          }`}
                        >
                          {c.kind === "direct" ? (
                            <Avatar name={c.title} dark={isActive} />
                          ) : (
                            <span
                              aria-hidden
                              className={`flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-badge)] font-mono text-[13px] font-bold ${
                                isActive ? "bg-obsidian text-accent" : "border border-border bg-background text-foreground"
                              }`}
                            >
                              {c.kind === "annonce" ? "!" : "#"}
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate font-semibold">{c.title}</span>
                              {list.length > 0 && (
                                <span className="shrink-0 font-mono text-[11px] font-semibold text-muted">{list.length}</span>
                              )}
                            </span>
                            <span className="block truncate text-[13px] text-muted">
                              {last ? `${last.author.split(" ")[0]} : ${last.text || "pièce jointe"}` : "Aucun message"}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <section className="card-surface flex min-w-0 flex-col overflow-hidden lg:h-[calc(100vh-20rem)] lg:min-h-[30rem]">
            <header className="flex items-center justify-between gap-3 border-b-[1.5px] border-border bg-background/60 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                {conv.kind === "direct" ? (
                  <Avatar name={conv.title} dark />
                ) : (
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-badge)] bg-obsidian font-mono text-[13px] font-bold text-accent"
                  >
                    {conv.kind === "annonce" ? "!" : "#"}
                  </span>
                )}
                <div className="min-w-0">
                  <h2 className="truncate font-display text-[1.5rem] font-bold uppercase leading-none text-foreground">
                    {conv.title}
                  </h2>
                  <p className="mt-1 text-[14px] text-muted">{subtitle}</p>
                </div>
              </div>
              <Badge>{badge}</Badge>
            </header>
            <div className="flex-1 overflow-y-auto p-5">
              <ChatThread messages={msgs(conv.id)} me="Thomas" empty="Pas encore de message. Écrivez le premier." />
            </div>
            <div className="border-t-[1.5px] border-border bg-surface p-4">
              <Composer
                onSend={(text, att) => sendConv(conv.id, "Thomas", text, att)}
                placeholder={conv.kind === "annonce" ? "Annonce à tous les chefs de chantier…" : `Message à ${conv.title}…`}
              />
            </div>
          </section>
        </div>
      ) : (
        <Card title="Réunions et coordination">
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
      )}
    </>
  );
}
