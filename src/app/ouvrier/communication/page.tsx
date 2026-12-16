"use client";

import { useEffect, useState } from "react";
import { byId, channelName, contacts, currentWorkerId, languages, MAIN_SITE, workerConv, type Lang } from "@/data/demo";
import { markSeen, sendConv, useDemo } from "@/data/store";
import { ChatThread, Composer } from "@/components/Chat";
import { Badge, Card, PageHeader } from "@/components/ui";

function speak(text: string, lang: Lang) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = languages[lang].voice;
  speechSynthesis.speak(u);
}

export default function Communication() {
  const s = useDemo();
  const [lang, setLang] = useState<Lang>("ar"); // langue maternelle d'Ahmed
  const me = byId(s.workers, currentWorkerId);
  const team = me.team;
  const chef = contacts.find((c) => c.id === s.sites.find((x) => x.id === MAIN_SITE)?.manager);
  const conv = workerConv(currentWorkerId);
  const list = s.messages.filter((m) => m.channel === "all" || m.channel === team).slice().reverse();
  const lastId = list[0]?.id;

  useEffect(() => {
    if (lastId) markSeen(lastId);
  }, [lastId]);

  return (
    <>
      <PageHeader title="Communication" subtitle={`Tout le chantier et équipe ${channelName(team, s.teams)}`} />
      <div role="radiogroup" aria-label="Langue" className="mb-4 flex flex-wrap gap-2">
        {(Object.keys(languages) as Lang[]).map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={l === lang}
            onClick={() => setLang(l)}
            className={`rounded-[var(--radius-badge)] border-2 px-3 py-1.5 font-mono text-[13px] font-semibold uppercase ${
              l === lang ? "border-foreground bg-foreground text-ivory" : "border-border bg-background text-foreground"
            }`}
          >
            {l} <span className="sr-only">{languages[l].label}</span>
          </button>
        ))}
      </div>
      <Card title={`Mon chef de chantier · ${chef?.name.split(" ")[0] ?? "—"}`} className="mb-6">
        <div className="mb-3 max-h-80 overflow-y-auto pr-1">
          <ChatThread messages={s.convMessages.filter((m) => m.conv === conv)} me={me.name} empty="Pas encore de message. Posez votre question à votre chef." />
        </div>
        <Composer onSend={(text, att) => sendConv(conv, me.name, text, att)} placeholder="Écrire à mon chef de chantier…" />
      </Card>
      <p className="eyebrow mb-2 text-muted">Consignes du chantier</p>
      <div className="flex flex-col gap-3">
        {list.map((m) => {
          const translated = m.translations?.[lang];
          const text = translated ?? m.text;
          return (
            <Card key={m.id} className={m.important ? "border-2 border-foreground shadow-[6px_6px_0_#242423]" : ""}>
              <div className="mb-2 flex items-center justify-between gap-2 text-[15px]">
                <span className="font-semibold text-foreground">{m.author}</span>
                <span className="text-muted">{channelName(m.channel, s.teams)} · {m.time}</span>
              </div>
              <div className="flex items-start gap-3">
                {m.picto && <span aria-hidden className="text-5xl">{m.picto}</span>}
                <p className="text-lg text-foreground" dir={translated && languages[lang].rtl ? "rtl" : "ltr"} lang={translated ? lang : "fr"}>{text}</p>
              </div>
              {lang !== "fr" && (
                <p className="mt-2 text-[15px] text-muted">{translated ? `Original : ${m.text}` : "Traduction non disponible pour ce message."}</p>
              )}
              <div className="mt-3 flex items-center justify-between gap-2">
                {m.important ? <Badge>Important</Badge> : <span />}
                <button type="button" onClick={() => speak(text, translated ? lang : "fr")} className="btn-secondary-light">
                  🔊 Écouter
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
