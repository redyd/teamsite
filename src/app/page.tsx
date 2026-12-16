import Image from "next/image";
import { PilotForm } from "@/components/PilotForm";
import { RolePreview } from "@/components/RolePreview";

const ROLES_LEDGER = [
  {
    index: "01",
    role: "L'ouvrier",
    context: "Sur mobile",
    description:
      "Consulte ses tâches dans sa langue, confirme dès que c'est terminé et signale un danger ou un manque de matériel en une photo.",
  },
  {
    index: "02",
    role: "Le chef de chantier",
    context: "Au pilotage",
    description:
      "Suit l'avancement des équipes en direct, réattribue les tâches dès qu'un ouvrier se libère et garde l'inventaire matériel à jour chaque soir.",
  },
  {
    index: "03",
    role: "Sécurité & présences",
    context: "RH & prévention",
    description:
      "Centralise le pointage quotidien sur place et veille à ce que chaque alerte de sécurité soit immédiatement vue et traitée.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Dark Industrial Hero */}
      <section className="surface-grain relative flex min-h-[82vh] flex-col justify-between overflow-hidden border-t-[5px] border-accent bg-obsidian text-ivory">
        {/* Technical blueprint grid */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        >
          <path
            d="M0 180H1200M0 540H1200M300 0V720M900 0V720"
            stroke="#e8eddf"
            strokeWidth="1.25"
          />
          <circle
            cx="900"
            cy="180"
            r="140"
            stroke="#f5cb5c"
            strokeWidth="1.5"
          />
        </svg>

        <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-4 px-6 py-7 md:px-10">
          <a
            href="#"
            className="flex items-center gap-3 font-display text-[32px] font-extrabold uppercase tracking-[0.02em] text-ivory"
          >
            <Image
              src="/logo.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-[var(--radius-btn)] border border-obsidian-border"
            />
            <span>
              TeamSite<span className="text-accent">.</span>
            </span>
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-5 text-[14px] font-semibold uppercase tracking-[0.05em] text-ivory-muted lg:flex"
          >
            <a href="#terrain" className="transition-colors hover:text-accent">
              Le terrain
            </a>
            <a href="#ecran" className="transition-colors hover:text-accent">
              Traduction
            </a>
            <a href="#boitier" className="transition-colors hover:text-accent">
              Hors ligne &amp; pointage
            </a>
          </nav>

          <div className="grid w-full grid-cols-2 gap-3 whitespace-nowrap sm:w-auto [&>a]:px-3 [&>a]:py-3 [&>a]:text-[16px] sm:[&>a]:px-4 sm:[&>a]:py-3.5 sm:[&>a]:text-[17px]">
            <a href="/demo" className="btn-secondary-dark">
              Lancer la démo
            </a>
            <a href="#pilote" className="btn-primary">
              Demander un pilote
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-24">
          <p className="eyebrow-tag">Construction · Belgique</p>

          <h1 className="display-hero mt-6 max-w-4xl text-ivory">
            Le chantier, enfin{" "}
            <span className="text-accent">lisible</span>.
          </h1>

          <div className="mt-12 grid gap-8 border-t-2 border-obsidian-border pt-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-[19px] font-medium leading-[1.5] text-ivory/90 lg:col-span-6 md:text-[21px]">
              Chaque ouvrier sait quoi faire, avec quoi, en sécurité — et est
              pointé automatiquement. Une seule application pensée pour les
              entreprises de construction belges.
            </p>

            <div className="grid gap-4 whitespace-nowrap sm:w-max sm:grid-cols-2 lg:col-span-6 lg:justify-self-end">
              <a href="#pilote" className="btn-primary">
                Planifier un pilote
              </a>
              <a href="#ecran" className="btn-secondary-dark">
                Écran ouvrier
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01 — Field Roles Ledger */}
      <section
        id="terrain"
        className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow-tag">01 / Le terrain</p>
            <h2 className="display-section mt-4 text-foreground">
              Un seul outil. Trois réalités.
            </h2>
            <p className="mt-5 text-[17px] leading-[1.6] text-muted">
              Conçu pour remplacer les fils WhatsApp perdus, les inventaires
              papier et les outils de pointage isolés.
            </p>
          </div>

          <div className="divide-y-2 divide-border border-t-2 border-obsidian md:col-span-8">
            {ROLES_LEDGER.map((item) => (
              <div
                key={item.index}
                className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-2">
                  <span className="inline-block rounded-[var(--radius-badge)] bg-obsidian px-2.5 py-1 font-mono text-[14px] font-semibold text-accent">
                    {item.index}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="display-card text-foreground">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                      {item.context}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-[17px] leading-[1.6] text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02 — Interactive Worker Screen */}
      <RolePreview />

      {/* Section 03 — Industrial Diptych */}
      <section
        id="boitier"
        className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-28"
      >
        <div className="grid gap-6 md:grid-cols-12">
          {/* Left Featured Steel Panel — Hors ligne */}
          <article className="card-steel surface-grain flex flex-col justify-between p-8 md:col-span-7 md:p-10">
            <div>
              <p className="eyebrow text-accent">03 / Sans réseau</p>
              <h2 className="display-section mt-3 text-ivory">
                Zéro réseau, zéro arrêt.
              </h2>
              <p className="mt-4 max-w-lg text-[17px] leading-[1.6] text-ivory/90">
                En sous-sol, en gros œuvre ou en zone blanche, nos boîtiers
                locaux créent un réseau directement sur le chantier. Les équipes
                continuent de travailler normalement et tout se synchronise dès
                le retour de la connexion.
              </p>
            </div>

            {/* Technical relay diagram */}
            <div className="my-10">
              <svg
                aria-hidden="true"
                viewBox="0 0 420 80"
                fill="none"
                className="w-full max-w-md text-ivory"
              >
                <rect
                  x="1"
                  y="22"
                  width="92"
                  height="36"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <text
                  x="47"
                  y="44"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  OUVRIERS
                </text>

                <line
                  x1="93"
                  y1="40"
                  x2="152"
                  y2="40"
                  stroke="#f5cb5c"
                  strokeWidth="1.75"
                  strokeDasharray="4 3"
                />

                <rect
                  x="152"
                  y="14"
                  width="116"
                  height="52"
                  rx="4"
                  stroke="#f5cb5c"
                  strokeWidth="2"
                />
                <text
                  x="210"
                  y="37"
                  textAnchor="middle"
                  fill="#f5cb5c"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  BOÎTIER LOCAL
                </text>
                <text
                  x="210"
                  y="53"
                  textAnchor="middle"
                  fill="#cfdbd5"
                  fontSize="9"
                  fontWeight="500"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  RÉSEAU CHANTIER
                </text>

                <line
                  x1="268"
                  y1="40"
                  x2="327"
                  y2="40"
                  stroke="#f5cb5c"
                  strokeWidth="1.75"
                  strokeDasharray="4 3"
                />

                <rect
                  x="327"
                  y="22"
                  width="92"
                  height="36"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <text
                  x="373"
                  y="44"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  BUREAU
                </text>
              </svg>
            </div>

            <p className="border-t border-obsidian-border pt-4 font-mono text-[13px] text-ivory-muted">
              Boîtiers pensés pour résister sur chantier · Synchronisation
              automatique en fin de journée
            </p>
          </article>

          {/* Right Asphalt Panel — ONSS 2027 */}
          <article className="surface-grain relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border-t-[5px] border-surface bg-obsidian p-8 text-ivory md:col-span-5 md:p-10">
            <div>
              <p className="eyebrow text-accent">Pointage légal</p>
              <p className="metric-value mt-6 text-accent">01.04.27</p>
              <h3 className="display-card mt-4 text-ivory">
                Prêt pour le pointage ONSS
              </h3>
              <p className="mt-4 text-[17px] leading-[1.6] text-ivory-muted">
                À partir d&apos;avril 2027, l&apos;enregistrement en temps réel
                des entrées et sorties devient obligatoire sur les chantiers dès
                500 000 € HTVA. Sur place, chaque ouvrier enregistre son arrivée
                et son départ en scannant un QR code avec son téléphone : aucun
                badge ni appareil à acheter.
              </p>
            </div>

            <p className="mt-10 border-t border-obsidian-border pt-4 font-mono text-[13px] text-ivory-muted">
              Check In &amp; Out at Work · Pointage intégré par QR code
            </p>
          </article>
        </div>
      </section>

      {/* Section 04 — Closing CTA */}
      <section
        id="pilote"
        className="border-t-2 border-border bg-background"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12 md:items-end md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="eyebrow-tag">04 / Chantier pilote</p>
            <h2 className="display-section mt-4 text-foreground">
              Essayez sur un vrai chantier.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-muted">
              Un abonnement simple par chantier actif. Commencez par un test
              accompagné avec une de vos équipes.
            </p>
          </div>

          <div className="md:col-span-7 md:pl-8">
            <PilotForm />
          </div>
        </div>
      </section>

      {/* Grounded Asphalt Footer */}
      <footer className="border-t-4 border-accent bg-obsidian text-ivory-muted">
        <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-3 px-6 py-8 text-[14px] sm:flex-row sm:items-center md:px-10">
          <p className="font-display text-[26px] font-extrabold uppercase tracking-[0.02em] text-ivory">
            TeamSite<span className="text-accent">.</span>
          </p>
          <p>
            Application de chantier pour la construction en Belgique · Données
            hébergées en Europe
          </p>
        </div>
      </footer>
    </div>
  );
}
