"use client";

// Fil de conversation et zone de saisie (texte + photo ou document joints, simulés côté navigateur).
import { useState } from "react";
import type { Attachment, ConvMessage } from "@/data/demo";
import { readPhoto } from "@/data/store";
import { Button, inputCls, Photo } from "./ui";

export function ChatThread({ messages, me, empty = "Aucun message." }: { messages: ConvMessage[]; me: string; empty?: string }) {
  if (messages.length === 0) return <p className="text-muted">{empty}</p>;
  return (
    <ol className="flex flex-col gap-3">
      {messages.map((m) => {
        const mine = m.author === me;
        return (
          <li key={m.id} className={`max-w-[85%] rounded-[var(--radius-btn)] px-3 py-2 ${mine ? "self-end bg-foreground text-ivory" : "self-start border-[1.5px] border-border bg-background text-foreground"}`}>
            <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${mine ? "text-accent" : "text-muted"}`}>{m.author} · {m.time}</p>
            <p className="mt-1 whitespace-pre-line">{m.text}</p>
            {m.attachment?.kind === "photo" && <Photo src={m.attachment.data} alt={m.attachment.name} />}
            {m.attachment?.kind === "document" && (
              <p className={`mt-2 rounded-[var(--radius-badge)] px-2 py-1 font-mono text-[12px] ${mine ? "bg-steel" : "bg-surface"}`}>📄 {m.attachment.name}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function Composer({ onSend, placeholder = "Écrire un message…", label = "Envoyer" }: { onSend: (text: string, attachment?: Attachment) => void; placeholder?: string; label?: string }) {
  const [text, setText] = useState("");
  const [attachment, setAttachment] = useState<Attachment>();
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim() && !attachment) return;
        onSend(text.trim(), attachment);
        setText("");
        setAttachment(undefined);
      }}
    >
      <textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label="Message" className={inputCls} />
      {attachment && (
        <p className="flex items-center justify-between gap-2 rounded-[var(--radius-badge)] bg-background px-2 py-1 font-mono text-[12px]">
          {attachment.kind === "photo" ? "📷" : "📄"} {attachment.name}
          <button type="button" onClick={() => setAttachment(undefined)} className="font-semibold underline">Retirer</button>
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label className="btn-secondary-light cursor-pointer !px-3 !py-2 !text-[15px]">
          📷 Photo
          <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
            const f = e.target.files?.[0];
            if (f) setAttachment({ kind: "photo", name: f.name, data: await readPhoto(f).catch(() => undefined) });
            e.target.value = "";
          }} />
        </label>
        {/* document : seul le nom est gardé (simulation, rien n'est envoyé) */}
        <label className="btn-secondary-light cursor-pointer !px-3 !py-2 !text-[15px]">
          📄 Document
          <input type="file" className="sr-only" onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setAttachment({ kind: "document", name: f.name });
            e.target.value = "";
          }} />
        </label>
        <Button type="submit" className="ml-auto !px-4 !py-2 !text-[15px]">{label}</Button>
      </div>
    </form>
  );
}
