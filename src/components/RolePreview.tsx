"use client";

import { useState } from "react";

type LangCode = "FR" | "NL" | "PL" | "RO";

const TRANSLATIONS: Record<
  LangCode,
  {
    name: string;
    zone: string;
    task: string;
    note: string;
    gear: string;
    done: string;
    doneConfirm: string;
    alert: string;
    alertConfirm: string;
  }
> = {
  FR: {
    name: "Français",
    zone: "Zone B2 · Gros œuvre",
    task: "Coffrage voile béton",
    note: "Vérifier l'aplomb avant coulage. Casque avec jugulaire obligatoire sous grue jusqu'à 15h30.",
    gear: "Niveau laser #04 · Étaiement 12×",
    done: "Marquer terminé",
    doneConfirm: "Validé · 11:42",
    alert: "Signaler un danger",
    alertConfirm: "Alerte envoyée au chef de chantier",
  },
  NL: {
    name: "Nederlands",
    zone: "Zone B2 · Ruwbouw",
    task: "Bekisting betonwand",
    note: "Controleer het lood vóór het storten. Helm met kinband verplicht onder de kraan tot 15u30.",
    gear: "Laserwaterpas #04 · Schoren 12×",
    done: "Markeer voltooid",
    doneConfirm: "Voltooid · 11:42",
    alert: "Gevaar melden",
    alertConfirm: "Melding verstuurd naar de werfleider",
  },
  PL: {
    name: "Polski",
    zone: "Strefa B2 · Stan surowy",
    task: "Szalowanie ściany betonowej",
    note: "Sprawdź pion przed wylaniem. Kask z paskiem obowiązkowy pod dźwigiem do 15:30.",
    gear: "Poziomica laserowa #04 · Stemple 12×",
    done: "Oznacz jako gotowe",
    doneConfirm: "Gotowe · 11:42",
    alert: "Zgłoś zagrożenie",
    alertConfirm: "Zgłoszenie wysłane do kierownika",
  },
  RO: {
    name: "Română",
    zone: "Zona B2 · Structură",
    task: "Cofraj perete beton",
    note: "Verificați verticalitatea înainte de turnare. Cască cu curea obligatorie sub macara până la 15:30.",
    gear: "Nivelă laser #04 · Popi 12×",
    done: "Marchează finalizat",
    doneConfirm: "Finalizat · 11:42",
    alert: "Semnalează pericol",
    alertConfirm: "Alertă trimisă șefului de șantier",
  },
};

export function RolePreview() {
  const [lang, setLang] = useState<LangCode>("FR");
  const [done, setDone] = useState(false);
  const [alerted, setAlerted] = useState(false);
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="ecran"
      className="border-y-2 border-border bg-surface"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12 md:items-start md:px-10 md:py-28">
        {/* Left column */}
        <div className="md:col-span-5">
          <p className="eyebrow-tag">02 / L&apos;écran ouvrier</p>
          <h2 className="display-section mt-4 text-foreground">
            Écrit en français. Lu dans sa langue.
          </h2>
          <p className="mt-4 max-w-sm text-[17px] leading-[1.6] text-muted">
            Le chef rédige la consigne une fois. Chaque ouvrier la reçoit
            traduite sur son téléphone, avec le matériel attribué et deux
            actions claires.
          </p>

          {/* Tactile language selector */}
          <div
            role="tablist"
            aria-label="Langue de la consigne"
            className="mt-9 flex flex-wrap gap-2.5"
          >
            {(Object.keys(TRANSLATIONS) as LangCode[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLang(code)}
                  className={`cursor-pointer rounded-[var(--radius-badge)] border-2 px-4 py-2.5 font-display text-[17px] font-bold uppercase tracking-[0.04em] transition-colors ${
                    active
                      ? "border-obsidian bg-obsidian text-accent"
                      : "border-obsidian/25 bg-background text-foreground hover:border-obsidian"
                  }`}
                >
                  {TRANSLATIONS[code].name}
                </button>
              );
            })}
          </div>

          <p className="mt-5 font-mono text-[13px] font-medium text-muted">
            Fonctionne même sans connexion mobile.
          </p>
        </div>

        {/* Right tactile field work-order card */}
        <div className="md:col-span-7 md:pl-6">
          <div className="overflow-hidden rounded-[var(--radius-card)] border-2 border-obsidian bg-background shadow-[6px_6px_0px_#242423]">
            {/* Dark rugged header bar */}
            <div className="flex items-center justify-between bg-obsidian px-6 py-4 font-mono text-[13px] font-semibold text-ivory-muted">
              <span>CHANTIER NAMUR-EST</span>
              <span className="text-accent">HORS LIGNE · {lang}</span>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-border pb-4">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {t.zone}
                </p>
                <p className="font-mono text-[13px] font-semibold text-obsidian">
                  08:30 — 12:00
                </p>
              </div>

              <h3 className="mt-5 font-display text-[36px] font-extrabold uppercase leading-[0.98] text-foreground md:text-[42px]">
                {t.task}
              </h3>

              <p className="mt-4 text-[17px] font-medium leading-[1.55] text-foreground/90 md:text-[18px]">
                {t.note}
              </p>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t-2 border-border pt-4 text-[16px]">
                <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">
                  Matériel
                </span>
                <span className="text-right font-semibold text-foreground">
                  {t.gear}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDone((prev) => !prev)}
                  className="btn-primary cursor-pointer"
                >
                  {done ? `✓ ${t.doneConfirm}` : t.done}
                </button>
                <button
                  type="button"
                  onClick={() => setAlerted((prev) => !prev)}
                  className="btn-secondary-light cursor-pointer"
                >
                  {alerted ? t.alertConfirm : t.alert}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
