"use client";

import { useEffect, useState } from "react";
import { byId, channelName, contacts, currentWorkerId, languages, MAIN_SITE, workerConv, workerLang } from "@/data/demo";
import { markSeen, sendConv, sendMessage, useDemo } from "@/data/store";
import { Avatar, ChatThread, Composer, TranslationMeta } from "@/components/Chat";
import { Badge, Card, PageHeader } from "@/components/ui";

export default function Communication() {
  const s = useDemo();
  const [tab, setTab] = useState<"consignes" | "equipe" | "chef">("consignes");
  const me = byId(s.workers, currentWorkerId);
  const lang = workerLang(me.language);
  const team = me.team;
  const teamLabel = channelName(team, s.teams);
  const teammates = s.workers.filter((w) => w.team === team && w.id !== me.id).map((w) => w.name);
  const chef = contacts.find((c) => c.id === s.sites.find((x) => x.id === MAIN_SITE)?.manager);
  const conv = workerConv(currentWorkerId);

  const consignes = s.messages.filter((m) => m.channel === "all").slice().reverse();
  const teamMsgs = s.messages.filter((m) => m.channel === team);
  const directMsgs = s.convMessages.filter((m) => m.conv === conv);

  const lastId = s.messages.filter((m) => m.channel === "all" || m.channel === team).at(-1)?.id;
  useEffect(() => {
    if (lastId) markSeen(lastId);
  }, [lastId]);

  const tabBtn = (id: "consignes" | "equipe" | "chef", label: string, count: number) => {
    const active = tab === id;
    return (
      <button
        type="button"
        role="tab"
        aria-selected={active}
        onClick={() => setTab(id)}
        className={`flex min-h-13 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-btn)] border-2 px-1.5 font-display text-[15px] font-bold uppercase tracking-[0.02em] transition-colors sm:px-3 sm:text-[17px] ${
          active
            ? "border-obsidian bg-obsidian text-accent"
            : "border-border bg-surface text-foreground hover:border-foreground"
        }`}
      >
        <span className="truncate">{label}</span>
        <span className={`shrink-0 rounded-[var(--radius-badge)] px-1.5 py-0.5 font-mono text-[11px] ${active ? "bg-accent text-obsidian" : "bg-background text-muted"}`}>
          {count}
        </span>
      </button>
    );
  };

  return (
    <>
      <PageHeader title="Messages" subtitle={`Équipe ${teamLabel}`} />

      {/* Trois onglets nets : consignes générales, canal d'équipe et discussion privée avec le chef */}
      <div role="tablist" aria-label="Type de messages" className="mb-5 grid grid-cols-3 gap-2">
        {tabBtn("consignes", "Consignes", consignes.length)}
        {tabBtn("equipe", "Équipe", teamMsgs.length)}
        {tabBtn("chef", "Chef", directMsgs.length)}
      </div>

      {tab === "consignes" && (
        <div className="flex flex-col gap-3">
          {consignes.map((m) => {
            const translated = lang !== "fr" ? m.translations?.[lang] : undefined;
            const text = translated ?? m.text;
            return (
              <Card key={m.id} className={m.important ? "border-2 border-foreground shadow-[6px_6px_0_#242423]" : ""}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[14px]">
                  <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                    {m.author} · Tout le chantier · {m.time}
                  </span>
                  {m.important && <Badge>Important</Badge>}
                </div>
                <div className="flex items-start gap-3">
                  {m.picto && <span aria-hidden className="text-4xl">{m.picto}</span>}
                  <p
                    className="text-lg font-medium leading-snug text-foreground"
                    dir={translated && languages[lang].rtl ? "rtl" : "ltr"}
                    lang={translated ? lang : "fr"}
                  >
                    {text}
                  </p>
                </div>
                {translated && <TranslationMeta original={m.text} />}
              </Card>
            );
          })}
        </div>
      )}

      {tab === "equipe" && (
        <section className="card-surface flex flex-col overflow-hidden">
          <header className="flex items-center justify-between gap-3 border-b-[1.5px] border-border bg-background/60 px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-badge)] bg-obsidian font-mono text-[14px] font-bold text-accent"
              >
                #
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-display text-[1.35rem] font-bold uppercase leading-none text-foreground">
                  {teamLabel}
                </h2>
                <p className="mt-1 truncate text-[13px] text-muted">
                  {teammates.length > 0 ? teammates.join(", ") : "Canal de l'équipe"}
                </p>
              </div>
            </div>
            <Badge>Équipe</Badge>
          </header>
          <div className="max-h-96 overflow-y-auto p-4">
            <ChatThread
              messages={teamMsgs}
              me={me.name}
              lang={lang}
              empty="Aucun message dans votre équipe pour l'instant."
            />
          </div>
          <div className="border-t-[1.5px] border-border bg-surface p-3.5">
            <Composer
              onSend={(text, att) => sendMessage(team, text, false, undefined, me.name, att)}
              placeholder={`Écrire à l'équipe ${teamLabel}…`}
            />
          </div>
        </section>
      )}

      {tab === "chef" && (
        <section className="card-surface flex flex-col overflow-hidden">
          <header className="flex items-center justify-between gap-3 border-b-[1.5px] border-border bg-background/60 px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={chef?.name ?? "Chef"} dark />
              <div className="min-w-0">
                <h2 className="truncate font-display text-[1.35rem] font-bold uppercase leading-none text-foreground">
                  {chef?.name ?? "Mon chef de chantier"}
                </h2>
                <p className="mt-1 text-[13px] text-muted">Chef de chantier · Discussion privée</p>
              </div>
            </div>
            <Badge>Privé</Badge>
          </header>
          <div className="max-h-96 overflow-y-auto p-4">
            <ChatThread
              messages={directMsgs}
              me={me.name}
              lang={lang}
              empty="Pas encore de message. Posez votre question à votre chef."
            />
          </div>
          <div className="border-t-[1.5px] border-border bg-surface p-3.5">
            <Composer
              onSend={(text, att) => sendConv(conv, me.name, text, att)}
              placeholder="Écrire à mon chef de chantier…"
            />
          </div>
        </section>
      )}
    </>
  );
}
