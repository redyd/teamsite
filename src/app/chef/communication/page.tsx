"use client";

import { useState } from "react";
import { byId, channelName, presetConsignes, workerConv } from "@/data/demo";
import { sendConv, sendMessage, useDemo } from "@/data/store";
import { ChatThread, Composer } from "@/components/Chat";
import { Badge, Button, Card, Field, inputCls, Item, List, PageHeader } from "@/components/ui";


export default function Communication() {
  const { messages, teams, convMessages, workers } = useDemo();
  // Fils privés avec les ouvriers : ceux qui ont déjà écrit d'abord.
  const lastFrom = (id: string) => convMessages.filter((m) => m.conv === workerConv(id)).at(-1);
  const withMsgs = workers.filter((w) => lastFrom(w.id));
  const [worker, setWorker] = useState(withMsgs.find((w) => lastFrom(w.id)?.author === w.name)?.id ?? workers[0]?.id ?? "");
  // Échanges avec Thomas (conducteur de travaux) : conversation directe + annonces générales.
  const fromThomas = convMessages.filter((m) => m.conv === "d-k1" || m.conv === "annonces");
  const channels = ["all", ...teams.map((t) => t.id)];
  const [channel, setChannel] = useState("all");
  const [preset, setPreset] = useState<string>("0"); // index de consigne traduite, "" = texte libre
  const [text, setText] = useState("");
  const [important, setImportant] = useState(true);
  const [sent, setSent] = useState(false);
  const free = preset === "";

  return (
    <>
      <PageHeader title="Communication" subtitle="Fils par chantier et par équipe" />
      <div className="grid gap-4 lg:grid-cols-[1fr_24rem]">
        <div className="flex flex-col gap-4">
          <Card title="Conducteur de travaux · Thomas">
            <div className="mb-4 max-h-96 overflow-y-auto pr-1">
              <ChatThread messages={fromThomas} me="Sophie Laurent" />
            </div>
            <Composer onSend={(text, att) => sendConv("d-k1", "Sophie Laurent", text, att)} placeholder="Répondre à Thomas ou lui signaler un problème…" label="Répondre" />
          </Card>
          <Card title="Messages des ouvriers">
            <div className="mb-3 max-w-sm">
              <Field label="Ouvrier">
                <select value={worker} onChange={(e) => setWorker(e.target.value)} className={inputCls}>
                  {withMsgs.length > 0 && (
                    <optgroup label="Conversations en cours">
                      {withMsgs.map((w) => <option key={w.id} value={w.id}>{w.name}{lastFrom(w.id)?.author === w.name ? " · à répondre" : ""}</option>)}
                    </optgroup>
                  )}
                  <optgroup label="Écrire à un ouvrier">
                    {workers.filter((w) => !lastFrom(w.id)).map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                  </optgroup>
                </select>
              </Field>
            </div>
            <div className="mb-4 max-h-96 overflow-y-auto pr-1">
              <ChatThread messages={convMessages.filter((m) => m.conv === workerConv(worker))} me="Sophie Laurent" empty="Aucun message avec cet ouvrier." />
            </div>
            <Composer onSend={(text, att) => sendConv(workerConv(worker), "Sophie Laurent", text, att)} placeholder={`Message à ${byId(workers, worker).name}…`} />
          </Card>
          {channels.map((c) => (
            <Card key={c} title={channelName(c, teams)}>
              <List>
                {messages.filter((m) => m.channel === c).slice().reverse().map((m) => (
                  <Item
                    key={m.id}
                    title={<>{m.picto && <span aria-hidden>{m.picto} </span>}{m.text}</>}
                    meta={`${m.author} · ${m.time}${m.translations ? " · traduit en 6 langues" : ""}`}
                    right={m.important ? <Badge>Important</Badge> : undefined}
                  />
                ))}
              </List>
            </Card>
          ))}
        </div>
        <Card title="Envoyer une consigne" className="h-fit lg:sticky lg:top-28">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(channel, text.trim(), important, free ? undefined : Number(preset));
              setText("");
              setSent(true);
            }}
          >
            <Field label="Destinataires">
              <select value={channel} onChange={(e) => setChannel(e.target.value)} className={inputCls}>
                {channels.map((c) => <option key={c} value={c}>{channelName(c, teams)}</option>)}
              </select>
            </Field>
            <Field label="Consigne">
              <select value={preset} onChange={(e) => { setPreset(e.target.value); setSent(false); }} className={inputCls}>
                {presetConsignes.map((c, i) => <option key={i} value={i}>{c.picto} {c.text.fr}</option>)}
                <option value="">Texte libre (non traduit)</option>
              </select>
            </Field>
            {free ? (
              <Field label="Message">
                <textarea required rows={3} value={text} onChange={(e) => { setText(e.target.value); setSent(false); }} placeholder="Écrire une consigne en français…" className={inputCls} />
              </Field>
            ) : (
              <p className="text-[15px] text-muted">Traduction automatique : FR · NL · EN · RO · PL · AR, avec pictogramme.</p>
            )}
            <label className="flex items-center gap-2 font-medium">
              <input type="checkbox" checked={important} onChange={(e) => setImportant(e.target.checked)} className="size-5 accent-[#242423]" />
              Consigne importante
            </label>
            <Button type="submit">Envoyer à {channelName(channel, teams).toLowerCase()}</Button>
            {sent && <p role="status" className="font-semibold text-emerald-800">✓ Consigne envoyée. Elle apparaît chez les ouvriers.</p>}
          </form>
        </Card>
      </div>
    </>
  );
}
