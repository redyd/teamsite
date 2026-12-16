// Briques visuelles de l'app, basées sur les tokens de DESIGN.md (globals.css).

export function PageHeader({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="eyebrow mb-2 text-accent-text">{eyebrow}</p>}
      <h1 className="display-section text-foreground">{title}</h1>
      {subtitle && <p className="mt-3 font-medium text-muted">{subtitle}</p>}
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card-surface p-5 ${className}`}>
      {title && <h2 className="mb-3 font-display text-[1.5rem] font-bold uppercase leading-[1.04] text-foreground">{title}</h2>}
      {children}
    </section>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <Card className="min-w-0">
      <p className="eyebrow text-[12px] leading-snug tracking-[0.06em] text-muted">{label}</p>
      <p className="mt-3 font-display text-[2.5rem] font-extrabold leading-[0.92] tabular-nums text-foreground sm:text-[3.25rem]">{value}</p>
      {hint && <p className="mt-2 text-[13px] leading-snug text-muted [overflow-wrap:anywhere]">{hint}</p>}
    </Card>
  );
}

const tones: Record<string, string> = {
  green: "bg-emerald-800 text-ivory",
  amber: "bg-accent text-foreground",
  red: "bg-red-700 text-white",
  neutral: "border border-border bg-background text-foreground",
};

// Couleur déduite du libellé, pour ne pas la répéter dans chaque page.
const toneOf: Record<string, keyof typeof tones> = {
  "Terminé": "green", "Envoyé (simulation)": "green", "Résolu": "green", "Traité": "green", "Présent": "green", "OK": "green",
  "En cours": "amber", "En attente": "amber", "Pris en charge": "amber", "Moyenne": "amber", "Stock bas": "amber",
  "Livré": "green", "Confirmée": "green", "Disponible": "green",
  "Non confirmée": "amber", "Affectée": "amber", "Normale": "amber", "En préparation": "amber",
  "En retard": "red", "Haute": "red", "Manque": "red",
  "Bloqué": "red", "Erreur": "red", "Nouveau": "red", "Élevée": "red", "Rupture": "red", "Absent": "red", "Important": "red",
};

export function Badge({ children }: { children: string }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-[var(--radius-badge)] px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${tones[toneOf[children] ?? "neutral"]}`}>
      {children}
    </span>
  );
}

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[15px]">
        <thead>
          <tr>{head.map((h) => <th key={h} className="eyebrow whitespace-nowrap px-3 py-2 text-muted">{h}</th>)}</tr>
        </thead>
        <tbody className="tabular-nums">
          {rows.map((r, i) => (
            <tr key={i} className="border-t-[1.5px] border-border">
              {r.map((c, j) => <td key={j} className="px-3 py-3">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="divide-y-[1.5px] divide-border">{children}</ul>;
}

export function Item({ title, meta, right }: { title: React.ReactNode; meta?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="font-semibold text-foreground">{title}</p>
        {meta && <p className="text-[15px] text-muted">{meta}</p>}
      </div>
      {right}
    </li>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { large?: boolean; secondary?: boolean };

// large : gros bouton pleine largeur pour l'ouvrier (gants, plein soleil).
export function Button({ large = false, secondary = false, className = "", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`${secondary ? "btn-secondary-light" : "btn-primary"} disabled:opacity-40 ${large ? "min-h-16 w-full text-[1.375rem]" : ""} ${className}`}
      {...props}
    />
  );
}

export const inputCls =
  "w-full rounded-[var(--radius-btn)] border-2 border-border bg-background px-3 py-2.5 text-foreground focus:border-foreground focus:outline-none";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="eyebrow text-muted">{label}</span>
      {children}
    </label>
  );
}

// Choix en gros boutons (statut, gravité…) : un geste, lisible avec des gants.
export function Choice<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value?: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          onClick={() => onChange(o)}
          className={`min-h-12 rounded-[var(--radius-btn)] border-2 px-2 font-display text-[16px] font-bold uppercase transition-colors ${
            o === value ? "border-foreground bg-foreground text-ivory" : "border-border bg-background text-foreground hover:border-foreground"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Photo({ src, alt }: { src?: string; alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- data URL locale, pas d'optimisation possible
  return src ? <img src={src} alt={alt} className="mt-2 max-h-40 rounded-[var(--radius-badge)] border-2 border-border" /> : null;
}

export function stockStatus(stock: number, min: number) {
  return stock === 0 ? "Rupture" : stock < min ? "Stock bas" : "OK";
}

export function Progress({ label, done, total, hint }: { label: React.ReactNode; done: number; total: number; hint?: string }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="py-2.5">
      <div className="mb-1 flex justify-between gap-2 text-[15px]">
        <span className="font-medium text-foreground">{label}</span>
        <span className="shrink-0 tabular-nums text-muted">{hint ?? `${done}/${total} · ${pct} %`}</span>
      </div>
      <div className="h-2 rounded-full bg-background" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-2 rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
