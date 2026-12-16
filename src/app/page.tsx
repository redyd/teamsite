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
      {/* Dark Architectural Hero */}
      <section className="surface-grain relative flex min-h-[82vh] flex-col justify-between overflow-hidden bg-obsidian text-ivory">
        {/* Subtle architectural hairline blueprint */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        >
          <path
            d="M0 180H1200M0 540H1200M300 0V720M900 0V720"
            stroke="#f5f3ec"
            strokeWidth="1"
          />
          <circle
            cx="900"
            cy="180"
            r="140"
            stroke="#3fbc62"
            strokeWidth="1"
          />
        </svg>

        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 md:px-10">
          <a
            href="#"
            className="font-serif text-[26px] tracking-[-0.015em] text-ivory"
          >
            TeamSite<span className="text-accent-bright">.</span>
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-8 text-[13px] text-ivory-muted md:flex"
          >
            <a href="#terrain" className="transition-colors hover:text-ivory">
              Le terrain
            </a>
            <a href="#ecran" className="transition-colors hover:text-ivory">
              Traduction
            </a>
            <a href="#boitier" className="transition-colors hover:text-ivory">
              Hors ligne &amp; pointage
            </a>
          </nav>

          <a href="#pilote" className="btn-primary">
            Demander un pilote
          </a>
        </header>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-20 md:px-10 md:pb-20">
          <p className="eyebrow text-accent-bright">
            Construction · Belgique
          </p>

          <h1 className="display-hero mt-5 max-w-4xl text-ivory">
            Le chantier, enfin{" "}
            <em className="italic text-accent-bright">lisible</em>.
          </h1>

          <div className="mt-12 grid gap-8 border-t border-obsidian-border pt-8 md:grid-cols-12 md:items-end">
            <p className="max-w-xl text-[17px] leading-[1.55] text-ivory/85 md:col-span-7">
              Chaque ouvrier sait quoi faire, avec quoi, en sécurité — et est
              pointé automatiquement. Une seule application pensée pour les
              entreprises de construction belges.
            </p>

            <div className="flex flex-wrap items-center gap-5 md:col-span-5 md:justify-end">
              <a href="#pilote" className="btn-primary">
                Planifier un pilote
              </a>
              <a
                href="#ecran"
                className="text-[13px] font-medium text-ivory-muted underline decoration-obsidian-border underline-offset-4 transition-colors hover:text-ivory"
              >
                Voir l&apos;écran ouvrier
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01 — Editorial Asymmetric Ledger */}
      <section
        id="terrain"
        className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-accent-text">01 / Le terrain</p>
            <h2 className="display-section mt-3 text-foreground">
              Un seul outil. Trois réalités.
            </h2>
            <p className="mt-4 text-[14px] leading-[1.65] text-muted">
              Conçu pour remplacer les fils WhatsApp perdus, les inventaires
              papier et les outils de pointage isolés.
            </p>
          </div>

          <div className="divide-y divide-border border-t border-border md:col-span-8">
            {ROLES_LEDGER.map((item) => (
              <div
                key={item.index}
                className="grid gap-3 py-8 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-[12px] text-accent-text sm:col-span-2">
                  {item.index}
                </span>
                <div className="sm:col-span-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="display-card text-foreground">
                      {item.role}
                    </h3>
                    <span className="text-[12px] text-muted">
                      {item.context}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-xl text-[14.5px] leading-[1.65] text-muted">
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

      {/* Section 03 — Asymmetric Architectural Diptych */}
      <section
        id="boitier"
        className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-28"
      >
        <div className="grid gap-5 md:grid-cols-12">
          {/* Left Featured Forest Panel — Hors ligne */}
          <article className="card-forest surface-grain flex flex-col justify-between p-8 md:col-span-7 md:p-10">
            <div>
              <p className="eyebrow text-ivory/75">03 / Sans réseau</p>
              <h2 className="display-section mt-3 text-ivory">
                Zéro réseau, zéro arrêt.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.6] text-ivory/82">
                En sous-sol, en gros œuvre ou en zone blanche, nos boîtiers
                locaux créent un réseau directement sur le chantier. Les équipes
                continuent de travailler normalement et tout se synchronise dès
                le retour de la connexion.
              </p>
            </div>

            {/* Crisp 1.1px relay diagram */}
            <div className="my-10">
              <svg
                aria-hidden="true"
                viewBox="0 0 420 76"
                fill="none"
                className="w-full max-w-md text-ivory/80"
              >
                <rect
                  x="1"
                  y="22"
                  width="92"
                  height="32"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <text
                  x="47"
                  y="42"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="10"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  OUVRIERS
                </text>

                <line
                  x1="93"
                  y1="38"
                  x2="156"
                  y2="38"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                />

                <rect
                  x="156"
                  y="16"
                  width="108"
                  height="44"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <text
                  x="210"
                  y="36"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="10"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  BOÎTIER LOCAL
                </text>
                <text
                  x="210"
                  y="50"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="8.5"
                  opacity="0.7"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  RÉSEAU CHANTIER
                </text>

                <line
                  x1="264"
                  y1="38"
                  x2="327"
                  y2="38"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                />

                <rect
                  x="327"
                  y="22"
                  width="92"
                  height="32"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <text
                  x="373"
                  y="42"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="10"
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  BUREAU
                </text>
              </svg>
            </div>

            <p className="border-t border-ivory/15 pt-4 text-[12px] text-ivory/72">
              Boîtiers pensés pour résister au chantier · Synchronisation
              automatique en fin de journée
            </p>
          </article>

          {/* Right Obsidian Panel — ONSS 2027 */}
          <article className="surface-grain relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-obsidian p-8 text-ivory md:col-span-5 md:p-10">
            <div>
              <p className="eyebrow text-accent-bright">Pointage légal</p>
              <p className="metric-value mt-6 text-ivory">01.04.27</p>
              <h3 className="display-card mt-4 text-ivory">
                Prêt pour le pointage ONSS
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-ivory-muted">
                À partir d&apos;avril 2027, l&apos;enregistrement en temps réel
                des entrées et sorties devient obligatoire sur les chantiers dès
                500 000 € HTVA. Vos ouvriers se pointent directement par QR code
                sur place, sans outil supplémentaire.
              </p>
            </div>

            <p className="mt-10 border-t border-obsidian-border pt-4 text-[12px] text-ivory-muted">
              Check In &amp; Out at Work · Pointage intégré par QR code
            </p>
          </article>
        </div>
      </section>

      {/* Section 04 — Asymmetric Closing CTA */}
      <section
        id="pilote"
        className="border-t border-border bg-background"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12 md:items-end md:px-10 md:py-28">
          <div className="md:col-span-5">
            <p className="eyebrow text-accent-text">04 / Chantier pilote</p>
            <h2 className="display-section mt-3 text-foreground">
              Essayez sur un vrai chantier.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-muted">
              Un abonnement simple par chantier actif. Commencez par un test
              accompagné avec une de vos équipes.
            </p>
          </div>

          <div className="md:col-span-7 md:pl-8">
            <PilotForm />
          </div>
        </div>
      </section>

      {/* Minimal Hairline Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-3 px-6 py-7 text-[12px] text-muted sm:flex-row sm:items-center md:px-10">
          <p className="font-serif text-lg text-foreground">
            TeamSite<span className="text-accent-text">.</span>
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
