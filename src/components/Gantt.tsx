"use client";

// Planning simple façon diagramme de Gantt : une barre par travail, une colonne par mois.
import { fmtDate, TODAY, type Priority, type Work } from "@/data/demo";

const day = (d: string) => new Date(d + "T12:00").getTime() / 86_400_000;
const barColor: Record<Priority, string> = { Haute: "bg-red-700 text-white", Normale: "bg-accent text-foreground", Basse: "bg-muted text-ivory" };

export function Gantt({ works, label, onSelect }: { works: Work[]; label: (w: Work) => string; onSelect?: (w: Work) => void }) {
  if (works.length === 0) return <p className="text-muted">Aucun travail planifié.</p>;
  const sorted = [...works].sort((a, b) => a.start.localeCompare(b.start));
  const from = Math.min(...sorted.map((w) => day(w.start)));
  const to = Math.max(...sorted.map((w) => day(w.end))) + 1;
  const pos = (d: string) => ((day(d) - from) / (to - from)) * 100;

  // Repères de mois entre le début et la fin.
  const months: { label: string; left: number }[] = [];
  const m = new Date(from * 86_400_000);
  m.setDate(1);
  while (m.getTime() / 86_400_000 < to) {
    const iso = m.toISOString().slice(0, 10);
    months.push({ label: m.toLocaleDateString("fr-BE", { month: "short", year: "2-digit" }), left: Math.max(0, pos(iso)) });
    m.setMonth(m.getMonth() + 1);
  }
  const today = pos(TODAY);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[44rem]">
        <div className="relative ml-[14rem] h-6 border-b-[1.5px] border-border font-mono text-[11px] font-semibold uppercase text-muted">
          {months.map((x) => <span key={x.label} className="absolute top-0 border-l border-border pl-1" style={{ left: `${x.left}%` }}>{x.label}</span>)}
        </div>
        <ul className="relative">
          {today >= 0 && today <= 100 && (
            <li aria-hidden className="pointer-events-none absolute inset-y-0 z-10 ml-[14rem] w-[calc(100%-14rem)]">
              <span className="absolute inset-y-0 border-l-2 border-dashed border-red-700" style={{ left: `${today}%` }} />
            </li>
          )}
          {sorted.map((w) => (
            <li key={w.id} className="flex items-center border-b border-border py-1.5">
              <div className="w-[14rem] shrink-0 pr-3">
                <p className="truncate text-[14px] font-semibold" title={w.title}>{w.title}</p>
                <p className="truncate text-[12px] text-muted">{label(w)}</p>
              </div>
              <div className="relative h-7 flex-1">
                <button
                  type="button"
                  onClick={() => onSelect?.(w)}
                  title={`${w.title} · ${fmtDate(w.start)} → ${fmtDate(w.end)} · priorité ${w.priority}`}
                  className={`absolute inset-y-0 overflow-hidden rounded-[var(--radius-badge)] px-2 text-left font-mono text-[11px] font-semibold whitespace-nowrap ${barColor[w.priority]} ${onSelect ? "cursor-pointer hover:outline-2 hover:outline-foreground" : "cursor-default"}`}
                  style={{ left: `${pos(w.start)}%`, width: `${Math.max(2, pos(w.end) - pos(w.start) + 100 / (to - from))}%` }}
                >
                  {fmtDate(w.start)} → {fmtDate(w.end)}
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-2 flex flex-wrap gap-4 font-mono text-[11px] font-semibold uppercase text-muted">
          <span><span className="mr-1 inline-block size-2.5 bg-red-700" />Priorité haute</span>
          <span><span className="mr-1 inline-block size-2.5 bg-accent" />Normale</span>
          <span><span className="mr-1 inline-block size-2.5 bg-muted" />Basse</span>
          <span><span className="mr-1 inline-block h-2.5 border-l-2 border-dashed border-red-700" />Aujourd&apos;hui</span>
        </p>
      </div>
    </div>
  );
}
