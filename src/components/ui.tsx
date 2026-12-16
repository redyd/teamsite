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
    <Card>
      <p className="eyebrow text-muted">{label}</p>
      <p className="mt-3 font-display text-[3.25rem] font-extrabold leading-[0.92] tabular-nums text-foreground">{value}</p>
      {hint && <p className="mt-2 text-[13px] text-muted">{hint}</p>}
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
  "Terminé": "green", "Envoyé": "green", "Clôturé": "green", "Présent": "green", "OK": "green",
  "En cours": "amber", "En attente": "amber", "Pris en charge": "amber", "Moyenne": "amber", "Stock bas": "amber",
  "Bloqué": "red", "Erreur": "red", "Ouvert": "red", "Élevée": "red", "Rupture": "red", "Absent": "red", "Important": "red",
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

export function Button({ children, large = false }: { children: React.ReactNode; large?: boolean }) {
  // Visuel seulement : les interactions viendront dans une phase suivante.
  // large : gros bouton pleine largeur pour l'ouvrier (gants, plein soleil).
  return (
    <button type="button" className={`btn-primary ${large ? "min-h-16 w-full text-[1.375rem]" : ""}`}>
      {children}
    </button>
  );
}

export function stockStatus(stock: number, min: number) {
  return stock === 0 ? "Rupture" : stock < min ? "Stock bas" : "OK";
}
