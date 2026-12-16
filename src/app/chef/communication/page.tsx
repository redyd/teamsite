"use client";

import { useState } from "react";
import { channelName, presetConsignes, teams } from "@/data/demo";
import { sendMessage, useDemo } from "@/data/store";
import { Badge, Button, Card, Field, inputCls, Item, List, PageHeader } from "@/components/ui";

const channels = ["all", ...teams.map((t) => t.id)];

export default function Communication() {
  const { messages } = useDemo();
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
          {channels.map((c) => (
            <Card key={c} title={channelName(c)}>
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
                {channels.map((c) => <option key={c} value={c}>{channelName(c)}</option>)}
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
            <Button type="submit">Envoyer à {channelName(channel).toLowerCase()}</Button>
            {sent && <p role="status" className="font-semibold text-emerald-800">✓ Consigne envoyée. Elle apparaît chez les ouvriers.</p>}
          </form>
        </Card>
      </div>
    </>
  );
}
