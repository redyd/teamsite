"use client";

// Fil de conversation et zone de saisie (texte + photo ou document joints, simulés côté navigateur).
import { useState } from "react";
import { languages, type Attachment, type ConvMessage, type Lang } from "@/data/demo";
import { readPhoto } from "@/data/store";
import { Button, Photo } from "./ui";

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function Avatar({ name, dark = false }: { name: string; dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-badge)] font-mono text-[12px] font-bold uppercase ${
        dark ? "bg-obsidian text-accent" : "border border-border bg-background text-foreground"
      }`}
    >
      {initials(name)}
    </span>
  );
}

function PhotoIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" className="size-4 shrink-0">
      <rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="7.5" cy="8.5" r="1.5" fill="currentColor" />
      <path d="M3.5 14l4-4 3 3 2.5-2.5 3.5 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" className="size-4 shrink-0">
      <path d="M5 2.5h6.5L15.5 6.5V17.5H5V2.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M11.5 2.5V6.5H15.5M7.5 10.5h5M7.5 13.5h3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function TranslateIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" className="size-3.5 shrink-0">
      <path d="M3 5h9M7.5 3v2M10.5 5c-.6 3-2.6 5.5-5.5 7M5.5 7.5c1.1 1.7 2.8 3.2 4.8 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.5 16.5l2.7-7 2.8 7M12.4 14.3h3.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Indication de traduction automatique + bouton pour afficher ou masquer le message original.
export function TranslationMeta({ original }: { original: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2 border-t border-border/70 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
          <TranslateIcon />
          Traduit automatiquement · FR
        </span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="cursor-pointer font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-accent-text underline underline-offset-4 hover:text-foreground"
        >
          {open ? "Masquer l'original" : "Voir l'original"}
        </button>
      </div>
      {open && (
        <p className="mt-2 rounded-[var(--radius-badge)] bg-surface/80 px-2.5 py-2 text-[14px] leading-snug text-foreground" dir="ltr" lang="fr">
          {original}
        </p>
      )}
    </div>
  );
}

export function ChatThread({
  messages,
  me,
  lang,
  empty = "Aucun message pour l'instant.",
}: {
  messages: Pick<ConvMessage, "id" | "author" | "time" | "text" | "translations" | "attachment">[];
  me: string;
  lang?: Lang;
  empty?: string;
}) {
  if (messages.length === 0) {
    return (
      <div className="flex min-h-40 items-center justify-center rounded-[var(--radius-btn)] border border-dashed border-border bg-background/60 p-6 text-center text-[15px] text-muted">
        {empty}
      </div>
    );
  }
  return (
    <ol className="flex flex-col gap-3">
      {messages.map((m) => {
        const mine = m.author === me;
        const translated = !mine && lang && lang !== "fr" ? m.translations?.[lang] : undefined;
        const rtl = Boolean(translated && lang && languages[lang].rtl);
        return (
          <li key={m.id} className={`flex max-w-[88%] items-end gap-2 ${mine ? "self-end flex-row-reverse" : "self-start"}`}>
            <Avatar name={m.author} dark={mine} />
            <div
              className={`rounded-[var(--radius-btn)] px-3.5 py-2.5 ${
                mine
                  ? "bg-obsidian text-ivory"
                  : "border-[1.5px] border-border bg-background text-foreground"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${mine ? "text-accent" : "text-foreground"}`}>
                  {mine ? "Vous" : m.author}
                </span>
                <span className={`font-mono text-[11px] tabular-nums ${mine ? "text-ivory-muted" : "text-muted"}`}>
                  {m.time}
                </span>
              </div>
              {(translated ?? m.text) && (
                <p
                  className="mt-1 whitespace-pre-line text-[15px] leading-snug"
                  dir={rtl ? "rtl" : "ltr"}
                  lang={translated && lang ? lang : "fr"}
                >
                  {translated ?? m.text}
                </p>
              )}
              {translated && <TranslationMeta original={m.text} />}
              {m.attachment?.kind === "photo" && <Photo src={m.attachment.data} alt={m.attachment.name} />}
              {m.attachment?.kind === "document" && (
                <p
                  className={`mt-2 inline-flex items-center gap-1.5 rounded-[var(--radius-badge)] px-2.5 py-1 font-mono text-[12px] ${
                    mine ? "bg-steel text-ivory" : "bg-surface text-foreground"
                  }`}
                >
                  <DocIcon />
                  {m.attachment.name}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Composer({
  onSend,
  placeholder = "Écrire un message…",
  label = "Envoyer",
}: {
  onSend: (text: string, attachment?: Attachment) => void;
  placeholder?: string;
  label?: string;
}) {
  const [text, setText] = useState("");
  const [attachment, setAttachment] = useState<Attachment>();

  const submit = () => {
    if (!text.trim() && !attachment) return;
    onSend(text.trim(), attachment);
    setText("");
    setAttachment(undefined);
  };

  return (
    <form
      className="rounded-[var(--radius-btn)] border-2 border-border bg-background p-2.5 focus-within:border-foreground"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <textarea
        rows={2}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={placeholder}
        aria-label="Message"
        className="w-full resize-none bg-transparent px-1 py-0.5 text-[15px] text-foreground placeholder:text-muted focus:outline-none"
      />
      {attachment && (
        <p className="mt-1.5 flex items-center justify-between gap-2 rounded-[var(--radius-badge)] bg-surface px-2.5 py-1.5 font-mono text-[12px] text-foreground">
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
            {attachment.kind === "photo" ? <PhotoIcon /> : <DocIcon />}
            <span className="truncate">{attachment.name}</span>
          </span>
          <button type="button" onClick={() => setAttachment(undefined)} className="shrink-0 font-semibold underline">
            Retirer
          </button>
        </p>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border/70 pt-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-badge)] border border-border bg-surface px-2.5 py-1.5 font-mono text-[12px] font-semibold uppercase text-foreground transition-colors hover:border-foreground">
          <PhotoIcon />
          Photo
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) setAttachment({ kind: "photo", name: f.name, data: await readPhoto(f).catch(() => undefined) });
              e.target.value = "";
            }}
          />
        </label>
        {/* document : seul le nom est gardé (simulation, rien n'est envoyé) */}
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-badge)] border border-border bg-surface px-2.5 py-1.5 font-mono text-[12px] font-semibold uppercase text-foreground transition-colors hover:border-foreground">
          <DocIcon />
          Document
          <input
            type="file"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setAttachment({ kind: "document", name: f.name });
              e.target.value = "";
            }}
          />
        </label>
        <Button type="submit" className="ml-auto px-4 py-2 text-[15px]">
          {label}
        </Button>
      </div>
    </form>
  );
}
