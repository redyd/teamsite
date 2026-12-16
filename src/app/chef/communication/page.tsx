"use client";

import { useState } from "react";
import { byId, channelName, presetConsignes, teamName, workerConv } from "@/data/demo";
import { sendConv, sendMessage, useDemo } from "@/data/store";
import { Avatar, ChatThread, Composer } from "@/components/Chat";
import { Badge, Button, inputCls, PageHeader } from "@/components/ui";

type Selection =
  | { kind: "thomas" }
  | { kind: "worker"; id: string }
  | { kind: "channel"; id: string };

export default function Communication() {
  const { messages, teams, convMessages, workers } = useDemo();
  const lastFrom = (id: string) => convMessages.filter((m) => m.conv === workerConv(id)).at(-1);
  const withMsgs = workers.filter((w) => lastFrom(w.id));
  const pendingWorker = withMsgs.find((w) => lastFrom(w.id)?.author === w.name);

  const [selected, setSelected] = useState<Selection>(
    pendingWorker ? { kind: "worker", id: pendingWorker.id } : { kind: "channel", id: "all" },
  );

  // État du compositeur de consignes (actif quand un canal de diffusion est sélectionné).
  const [mode, setMode] = useState<"preset" | "free">("preset");
  const [preset, setPreset] = useState(0);
  const [freeText, setFreeText] = useState("");
  const [important, setImportant] = useState(true);
  const [sentNotice, setSentNotice] = useState(false);

  const fromThomas = convMessages.filter((m) => m.conv === "d-k1" || m.conv === "annonces");
  const lastThomas = fromThomas.at(-1);
  const channels = ["all", ...teams.map((t) => t.id)];

  const isSelected = (s: Selection) =>
    selected.kind === s.kind && (s.kind === "thomas" || ("id" in selected && selected.id === s.id));

  const itemCls = (active: boolean) =>
    `flex w-full cursor-pointer items-center gap-3 rounded-[var(--radius-btn)] border-2 px-3 py-2.5 text-left transition-colors ${
      active
        ? "border-foreground bg-accent text-foreground"
        : "border-transparent hover:bg-background"
    }`;

  // Ouvriers visibles dans la liste : ceux qui ont une conversation + celui éventuellement sélectionné via le sélecteur.
  const listedWorkers =
    selected.kind === "worker" && !withMsgs.some((w) => w.id === selected.id)
      ? [...withMsgs, byId(workers, selected.id)]
      : withMsgs;
  const otherWorkers = workers.filter((w) => !listedWorkers.some((x) => x.id === w.id));

  return (
    <>
      <PageHeader title="Messagerie" subtitle="Conversations directes et consignes par équipe" />
      <div className="grid gap-4 lg:grid-cols-[21rem_1fr]">
        {/* Colonne gauche : tous les fils organisés par type */}
        <nav
          aria-label="Conversations et canaux"
          className="card-surface flex min-w-0 flex-col gap-5 p-4 lg:h-[calc(100vh-16rem)] lg:min-h-[32rem] lg:overflow-y-auto"
        >
          {/* 1. Consignes d'équipe (diffusions) */}
          <div>
            <p className="eyebrow mb-2 text-muted">Consignes d&apos;équipe</p>
            <ul className="space-y-1">
              {channels.map((c) => {
                const list = messages.filter((m) => m.channel === c);
                const last = list.at(-1);
                const active = isSelected({ kind: "channel", id: c });
                return (
                  <li key={c}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected({ kind: "channel", id: c });
                        setSentNotice(false);
                      }}
                      aria-current={active || undefined}
                      className={itemCls(active)}
                    >
                      <span
                        aria-hidden
                        className={`flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-badge)] font-mono text-[13px] font-bold ${
                          active ? "bg-obsidian text-accent" : "border border-border bg-background text-foreground"
                        }`}
                      >
                        #
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="truncate font-semibold">{channelName(c, teams)}</span>
                          <span className="shrink-0 font-mono text-[11px] font-semibold text-muted">{list.length}</span>
                        </span>
                        <span className="block truncate text-[13px] text-muted">
                          {last ? last.text : "Aucune consigne"}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 2. Messages directs avec les ouvriers */}
          <div>
            <p className="eyebrow mb-2 text-muted">Messages directs · Ouvriers</p>
            <ul className="space-y-1">
              {listedWorkers.map((w) => {
                const last = lastFrom(w.id);
                const needsReply = last?.author === w.name;
                const active = isSelected({ kind: "worker", id: w.id });
                return (
                  <li key={w.id}>
                    <button
                      type="button"
                      onClick={() => setSelected({ kind: "worker", id: w.id })}
                      aria-current={active || undefined}
                      className={itemCls(active)}
                    >
                      <Avatar name={w.name} dark={active} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="truncate font-semibold">{w.name}</span>
                          {needsReply && (
                            <span className="shrink-0 rounded-[var(--radius-badge)] bg-obsidian px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-accent">
                              À répondre
                            </span>
                          )}
                        </span>
                        <span className="block truncate text-[13px] text-muted">
                          {last ? `${last.author.split(" ")[0]} : ${last.text || "pièce jointe"}` : "Nouvelle conversation"}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {otherWorkers.length > 0 && (
              <div className="mt-2">
                <select
                  aria-label="Écrire à un autre ouvrier"
                  value=""
                  onChange={(e) => e.target.value && setSelected({ kind: "worker", id: e.target.value })}
                  className={`${inputCls} py-1.5 text-[14px]`}
                >
                  <option value="" disabled>+ Écrire à un ouvrier…</option>
                  {otherWorkers.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name} ({teamName(teams, w.team)})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* 3. Direction */}
          <div>
            <p className="eyebrow mb-2 text-muted">Direction</p>
            <button
              type="button"
              onClick={() => setSelected({ kind: "thomas" })}
              aria-current={isSelected({ kind: "thomas" }) || undefined}
              className={itemCls(isSelected({ kind: "thomas" }))}
            >
              <Avatar name="Thomas" dark={isSelected({ kind: "thomas" })} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">Thomas</span>
                <span className="block truncate text-[13px] text-muted">
                  {lastThomas ? `${lastThomas.author.split(" ")[0]} : ${lastThomas.text || "pièce jointe"}` : "Conducteur de travaux"}
                </span>
              </span>
            </button>
          </div>
        </nav>

        {/* Colonne droite : fil actif unique */}
        <section className="card-surface flex min-w-0 flex-col overflow-hidden lg:h-[calc(100vh-16rem)] lg:min-h-[32rem]">
          {selected.kind === "thomas" && (
            <>
              <header className="flex items-center justify-between gap-3 border-b-[1.5px] border-border bg-background/60 px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name="Thomas" dark />
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-[1.5rem] font-bold uppercase leading-none text-foreground">
                      Thomas
                    </h2>
                    <p className="mt-1 text-[14px] text-muted">Conducteur de travaux · Échanges directs et annonces</p>
                  </div>
                </div>
                <Badge>Direction</Badge>
              </header>
              <div className="flex-1 overflow-y-auto p-5">
                <ChatThread messages={fromThomas} me="Sophie Laurent" />
              </div>
              <div className="border-t-[1.5px] border-border bg-surface p-4">
                <Composer
                  onSend={(text, att) => sendConv("d-k1", "Sophie Laurent", text, att)}
                  placeholder="Répondre à Thomas ou lui signaler un problème…"
                  label="Répondre"
                />
              </div>
            </>
          )}

          {selected.kind === "worker" && (() => {
            const w = byId(workers, selected.id);
            const thread = convMessages.filter((m) => m.conv === workerConv(w.id));
            return (
              <>
                <header className="flex items-center justify-between gap-3 border-b-[1.5px] border-border bg-background/60 px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={w.name} dark />
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-[1.5rem] font-bold uppercase leading-none text-foreground">
                        {w.name}
                      </h2>
                      <p className="mt-1 text-[14px] text-muted">
                        {w.trade} · {teamName(teams, w.team)} · Langue : {w.language}
                      </p>
                    </div>
                  </div>
                  <Badge>Message privé</Badge>
                </header>
                <div className="flex-1 overflow-y-auto p-5">
                  <ChatThread messages={thread} me="Sophie Laurent" empty={`Aucun message avec ${w.name}.`} />
                </div>
                <div className="border-t-[1.5px] border-border bg-surface p-4">
                  <Composer
                    onSend={(text, att) => sendConv(workerConv(w.id), "Sophie Laurent", text, att)}
                    placeholder={`Écrire à ${w.name}…`}
                  />
                </div>
              </>
            );
          })()}

          {selected.kind === "channel" && (() => {
            const list = messages.filter((m) => m.channel === selected.id);
            const name = channelName(selected.id, teams);
            return (
              <>
                <header className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-border bg-background/60 px-5 py-4">
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-[1.5rem] font-bold uppercase leading-none text-foreground">
                      # {name}
                    </h2>
                    <p className="mt-1 text-[14px] text-muted">
                      Consignes visibles par {selected.id === "all" ? "tous les ouvriers du chantier" : `l'équipe ${name}`}
                    </p>
                  </div>
                  <Badge>Diffusion</Badge>
                </header>

                <div className="flex-1 overflow-y-auto p-5">
                  {list.length === 0 ? (
                    <div className="flex min-h-40 items-center justify-center rounded-[var(--radius-btn)] border border-dashed border-border bg-background/60 p-6 text-center text-[15px] text-muted">
                      Aucune consigne envoyée dans ce canal.
                    </div>
                  ) : (
                    <ol className="flex flex-col gap-3">
                      {list.map((m) => (
                        <li
                          key={m.id}
                          className={`rounded-[var(--radius-btn)] border-[1.5px] bg-background p-4 ${
                            m.important ? "border-foreground" : "border-border"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                              {m.author} · {m.time}
                              {m.translations && " · Traduit en 6 langues"}
                            </span>
                            {m.important && <Badge>Important</Badge>}
                          </div>
                          <p className="mt-2 text-[16px] font-medium text-foreground">
                            {m.picto && <span aria-hidden className="mr-2">{m.picto}</span>}
                            {m.text}
                          </p>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                {/* Compositeur de consigne intégré directement en bas du canal */}
                <form
                  className="border-t-[1.5px] border-border bg-surface p-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (mode === "free" && !freeText.trim()) return;
                    sendMessage(selected.id, freeText.trim(), important, mode === "preset" ? preset : undefined);
                    setFreeText("");
                    setSentNotice(true);
                  }}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div role="tablist" aria-label="Type de consigne" className="inline-flex rounded-[var(--radius-badge)] border border-border bg-background p-0.5">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === "preset"}
                        onClick={() => { setMode("preset"); setSentNotice(false); }}
                        className={`cursor-pointer rounded-[3px] px-3 py-1 font-mono text-[12px] font-semibold uppercase transition-colors ${
                          mode === "preset" ? "bg-obsidian text-accent" : "text-muted hover:text-foreground"
                        }`}
                      >
                        Traduite (6 langues)
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === "free"}
                        onClick={() => { setMode("free"); setSentNotice(false); }}
                        className={`cursor-pointer rounded-[3px] px-3 py-1 font-mono text-[12px] font-semibold uppercase transition-colors ${
                          mode === "free" ? "bg-obsidian text-accent" : "text-muted hover:text-foreground"
                        }`}
                      >
                        Texte libre
                      </button>
                    </div>
                    <label className="flex cursor-pointer items-center gap-2 text-[14px] font-semibold text-foreground">
                      <input
                        type="checkbox"
                        checked={important}
                        onChange={(e) => setImportant(e.target.checked)}
                        className="size-4 accent-[#242423]"
                      />
                      Consigne importante
                    </label>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                    {mode === "preset" ? (
                      <select
                        aria-label="Consigne préenregistrée"
                        value={preset}
                        onChange={(e) => { setPreset(Number(e.target.value)); setSentNotice(false); }}
                        className={`${inputCls} flex-1 py-2.5 text-[15px]`}
                      >
                        {presetConsignes.map((c, i) => (
                          <option key={i} value={i}>
                            {c.picto} {c.text.fr}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        required
                        value={freeText}
                        onChange={(e) => { setFreeText(e.target.value); setSentNotice(false); }}
                        placeholder={`Écrire une consigne à ${name.toLowerCase()}…`}
                        aria-label="Consigne"
                        className={`${inputCls} flex-1 py-2.5 text-[15px]`}
                      />
                    )}
                    <Button type="submit" className="shrink-0 whitespace-nowrap px-5 py-2.5 text-[16px]">
                      Envoyer
                    </Button>
                  </div>
                  {sentNotice && (
                    <p role="status" className="mt-2 text-[14px] font-semibold text-emerald-800">
                      ✓ Consigne publiée dans « {name} ».
                    </p>
                  )}
                </form>
              </>
            );
          })()}
        </section>
      </div>
    </>
  );
}
