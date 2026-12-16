"use client";

import { useState } from "react";

type LangCode = "FR" | "NL" | "PL" | "RO";

interface ScreenCopy {
  name: string;
  offlineLabel: string;
  translatedFrom?: string;
  statusActive: string;
  statusDone: string;
  zone: string;
  task: string;
  instruction: string;
  safetyTitle: string;
  safetyRule: string;
  gearHeading: string;
  gear: { name: string; code: string }[];
  done: string;
  doneConfirm: string;
  alert: string;
  alertSent: string;
  alertSub: string;
  cancel: string;
}

const TRANSLATIONS: Record<LangCode, ScreenCopy> = {
  FR: {
    name: "Français",
    offlineLabel: "BOÎTIER LOCAL",
    statusActive: "En cours",
    statusDone: "Validé · 11:42",
    zone: "Zone B2 · Gros œuvre",
    task: "Coffrage voile béton",
    instruction: "Vérifier l'aplomb au laser avant le coulage de 13h.",
    safetyTitle: "Sécurité · Sous grue → 15:30",
    safetyRule: "Casque avec jugulaire obligatoire",
    gearHeading: "Matériel attribué",
    gear: [
      { name: "Niveau laser rotatif", code: "#04" },
      { name: "Étais de coffrage", code: "12×" },
    ],
    done: "Marquer terminé",
    doneConfirm: "Validé · 11:42",
    alert: "Signaler un danger",
    alertSent: "Alerte envoyée au chef",
    alertSub: "Zone B2 · Horodatée 11:42 · Synchronisation locale",
    cancel: "Annuler",
  },
  NL: {
    name: "Nederlands",
    offlineLabel: "LOKALE BOX",
    translatedFrom: "Vertaald uit FR",
    statusActive: "Bezig",
    statusDone: "Voltooid · 11:42",
    zone: "Zone B2 · Ruwbouw",
    task: "Bekisting betonwand",
    instruction: "Controleer het lood met de laser vóór het storten om 13u.",
    safetyTitle: "Veiligheid · Onder kraan → 15:30",
    safetyRule: "Helm met kinband verplicht",
    gearHeading: "Toegewezen materiaal",
    gear: [
      { name: "Rotatielaser", code: "#04" },
      { name: "Bekistingsschoren", code: "12×" },
    ],
    done: "Markeer voltooid",
    doneConfirm: "Voltooid · 11:42",
    alert: "Gevaar melden",
    alertSent: "Melding naar werfleider",
    alertSub: "Zone B2 · Tijdstempel 11:42 · Lokale sync",
    cancel: "Annuleren",
  },
  PL: {
    name: "Polski",
    offlineLabel: "LOKALNA SIEĆ",
    translatedFrom: "Tłumaczenie z FR",
    statusActive: "W toku",
    statusDone: "Gotowe · 11:42",
    zone: "Strefa B2 · Stan surowy",
    task: "Szalowanie ściany betonowej",
    instruction: "Sprawdź pion laserem przed wylaniem betonu o 13:00.",
    safetyTitle: "BHP · Pod dźwigiem → 15:30",
    safetyRule: "Kask z paskiem obowiązkowy",
    gearHeading: "Przypisany sprzęt",
    gear: [
      { name: "Niwelator laserowy", code: "#04" },
      { name: "Stemple szalunkowe", code: "12×" },
    ],
    done: "Oznacz jako gotowe",
    doneConfirm: "Gotowe · 11:42",
    alert: "Zgłoś zagrożenie",
    alertSent: "Wysłano do kierownika",
    alertSub: "Strefa B2 · Godz. 11:42 · Synchronizacja lokalna",
    cancel: "Anuluj",
  },
  RO: {
    name: "Română",
    offlineLabel: "REȚEA LOCALĂ",
    translatedFrom: "Tradus din FR",
    statusActive: "În lucru",
    statusDone: "Finalizat · 11:42",
    zone: "Zona B2 · Structură",
    task: "Cofraj perete beton",
    instruction: "Verificați verticalitatea cu laserul înainte de turnarea de la 13:00.",
    safetyTitle: "Siguranță · Sub macara → 15:30",
    safetyRule: "Cască cu curea obligatorie",
    gearHeading: "Echipament alocat",
    gear: [
      { name: "Nivelă laser rotativă", code: "#04" },
      { name: "Popi metalici", code: "12×" },
    ],
    done: "Marchează finalizat",
    doneConfirm: "Finalizat · 11:42",
    alert: "Semnalează pericol",
    alertSent: "Alertă trimisă șefului",
    alertSub: "Zona B2 · Ora 11:42 · Sincronizare locală",
    cancel: "Anulează",
  },
};

const LANGS = Object.keys(TRANSLATIONS) as LangCode[];

// Superpose toutes les traductions dans la même cellule : la hauteur suit la plus longue
// (souvent le polonais), donc rien ne bouge quand on change de langue.
function Fit({ lang, pick }: { lang: LangCode; pick: (t: ScreenCopy) => React.ReactNode }) {
  return (
    <span className="grid">
      {LANGS.map((code) => (
        <span
          key={code}
          aria-hidden={code !== lang}
          className={`col-start-1 row-start-1 ${code === lang ? "" : "invisible"}`}
        >
          {pick(TRANSLATIONS[code])}
        </span>
      ))}
    </span>
  );
}

export function RolePreview() {
  const [lang, setLang] = useState<LangCode>("FR");
  const [done, setDone] = useState(false);
  const [alerted, setAlerted] = useState(false);
  const [checkedGear, setCheckedGear] = useState<Record<string, boolean>>({
    "#04": true,
    "12×": true,
  });
  const t = TRANSLATIONS[lang];

  function toggleGear(code: string) {
    setCheckedGear((prev) => ({ ...prev, [code]: !prev[code] }));
  }

  return (
    <section id="ecran" className="border-y-2 border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12 md:items-center md:px-10 md:py-28">
        {/* Left column */}
        <div className="md:col-span-5">
          <p className="eyebrow-tag">02 / L&apos;écran ouvrier</p>
          <h2 className="display-section mt-4 text-foreground">
            Écrit en français. Lu dans sa langue.
          </h2>
          <p className="mt-4 max-w-sm text-[17px] leading-[1.6] text-muted">
            Le chef rédige la consigne une fois. Chaque ouvrier la reçoit
            traduite sur son téléphone, avec les règles de sécurité, le matériel
            et deux actions lisibles même avec des gants.
          </p>

          {/* Tactile language selector */}
          <div
            role="tablist"
            aria-label="Langue de la consigne"
            className="mt-9 grid max-w-sm grid-cols-2 gap-2.5"
          >
            {LANGS.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLang(code)}
                  className={`cursor-pointer rounded-[var(--radius-badge)] border-2 px-4 py-2.5 text-center font-display text-[17px] font-bold uppercase tracking-[0.04em] transition-colors ${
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
            Essayez les boutons directement sur le téléphone →
          </p>
        </div>

        {/* Right column — Rugged handheld mobile app mockup */}
        <div className="flex justify-center md:col-span-7 md:justify-end">
          <div className="w-full max-w-[392px] rounded-[2rem] bg-obsidian p-2.5 ring-1 ring-obsidian/15">
            {/* Inner screen */}
            <div className="flex flex-col overflow-hidden rounded-[1.45rem] bg-background text-foreground">
              {/* Mobile status bar + site header */}
              <div className="bg-obsidian px-5 pb-4 pt-3 text-ivory">
                <div className="flex items-center justify-between font-mono text-[11px] font-medium text-ivory-muted">
                  <span>09:41</span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    {t.offlineLabel}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-[20px] font-extrabold uppercase leading-none tracking-[0.03em] text-ivory">
                      NAMUR-EST
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ivory-muted">
                      <Fit lang={lang} pick={(x) => x.zone} />
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {t.translatedFrom && (
                      <span className="rounded-[3px] bg-obsidian-surface px-2 py-1 font-mono text-[10px] font-medium text-ivory-muted">
                        {t.translatedFrom}
                      </span>
                    )}
                    <span className="rounded-[3px] bg-accent px-2 py-1 font-mono text-[11px] font-bold text-obsidian">
                      {lang}
                    </span>
                  </div>
                </div>
              </div>

              {/* Screen body */}
              <div className="space-y-4 p-5">
                {/* Shift time + live status */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-muted">
                    08:30 — 12:00
                  </span>
                  <span
                    className={`rounded-[3px] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${
                      done
                        ? "bg-accent text-obsidian"
                        : "bg-surface text-obsidian"
                    }`}
                  >
                    {done ? t.statusDone : t.statusActive}
                  </span>
                </div>

                {/* Main task */}
                <div>
                  <h3 className="font-display text-[34px] font-extrabold uppercase leading-[0.95] text-foreground">
                    <Fit lang={lang} pick={(x) => x.task} />
                  </h3>
                  <p className="mt-2.5 text-[16px] font-medium leading-[1.45] text-foreground/85">
                    <Fit lang={lang} pick={(x) => x.instruction} />
                  </p>
                </div>

                {/* Dedicated high-visibility safety / EPI banner */}
                <div className="flex items-start gap-3 rounded-[var(--radius-badge)] border-l-4 border-accent bg-obsidian px-3.5 py-3 text-ivory">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  >
                    <path
                      d="M10 2.5L18.2 16.8H1.8L10 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 8V11.8M10 14.3H10.01"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                      <Fit lang={lang} pick={(x) => x.safetyTitle} />
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold leading-snug text-ivory">
                      <Fit lang={lang} pick={(x) => x.safetyRule} />
                    </p>
                  </div>
                </div>

                {/* Interactive gear checklist */}
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                    {t.gearHeading}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {t.gear.map((item) => {
                      const checked = Boolean(checkedGear[item.code]);
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => toggleGear(item.code)}
                          aria-pressed={checked}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-badge)] bg-surface px-3.5 py-2.5 text-left transition-colors hover:bg-surface-hover"
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border-2 font-mono text-[12px] font-bold ${
                                checked
                                  ? "border-obsidian bg-obsidian text-accent"
                                  : "border-obsidian/40 bg-background text-transparent"
                              }`}
                            >
                              ✓
                            </span>
                            <span
                              className={`text-[15px] font-semibold ${
                                checked
                                  ? "text-foreground"
                                  : "text-muted line-through"
                              }`}
                            >
                              {item.name}
                            </span>
                          </span>
                          <span className="font-mono text-[12px] font-semibold text-obsidian">
                            {item.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Glove-friendly bottom action dock */}
              <div className="border-t-2 border-border bg-surface/65 p-4">
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setDone((prev) => !prev)}
                    className={`flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-btn)] border-2 px-3 font-display text-[20px] font-extrabold uppercase tracking-[0.04em] transition-colors ${
                      done
                        ? "border-obsidian bg-obsidian text-accent"
                        : "border-accent bg-accent text-obsidian hover:bg-accent-hover"
                    }`}
                  >
                    <span>{done ? "✓" : "●"}</span>
                    <span>{done ? t.doneConfirm : t.done}</span>
                  </button>

                  {alerted ? (
                    <div className="flex min-h-13 items-center justify-between gap-2 rounded-[var(--radius-btn)] bg-obsidian px-3.5 py-2 text-ivory">
                      <div className="min-w-0">
                        <p className="font-display text-[17px] font-bold uppercase leading-none text-accent">
                          {t.alertSent}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-ivory-muted">
                          {t.alertSub}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAlerted(false)}
                        className="shrink-0 cursor-pointer rounded-[3px] border border-obsidian-border px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase text-ivory hover:border-accent hover:text-accent"
                      >
                        {t.cancel}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAlerted(true)}
                      className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-btn)] border-2 border-obsidian bg-background px-3 font-display text-[20px] font-bold uppercase tracking-[0.04em] text-obsidian transition-colors hover:bg-obsidian hover:text-ivory"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-4 w-4 shrink-0"
                      >
                        <path
                          d="M10 2.5L18.2 16.8H1.8L10 2.5Z"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 8V11.8M10 14.3H10.01"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span>{t.alert}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
