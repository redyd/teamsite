"use client";

// Simulation visuelle du boîtier Wi-Fi TeamSite : réseau local du chantier, avec ou sans Internet.
import { isPresent } from "@/data/demo";
import { goOffline, restoreConnection, useDemo } from "@/data/store";
import { Button, Card, PageHeader } from "@/components/ui";
import { WifiIcon } from "@/components/Network";

const BOX = { x: 400, y: 250 };
const CLOUD = { x: 400, y: 52 };

export default function Boitier() {
  const s = useDemo();
  const phones = s.workers.filter(isPresent).slice(0, 8);
  // Téléphones répartis en arc sous le boîtier.
  const placed = phones.map((w, i) => {
    const a = Math.PI * (0.08 + (0.84 * i) / Math.max(1, phones.length - 1));
    return { w, x: BOX.x - Math.cos(a) * 320, y: BOX.y + Math.sin(a) * 150 + 20 };
  });
  const online = !s.offline;

  return (
    <>
      <PageHeader title="Boîtier Wi-Fi" subtitle="Le réseau local du chantier continue de fonctionner sans Internet" />
      <div className="grid gap-4 lg:grid-cols-[1fr_18rem]">
        <Card className="overflow-hidden !bg-obsidian !border-foreground text-ivory">
          <svg viewBox="0 0 800 500" role="img" aria-label={`Boîtier TeamSite relié à ${phones.length} smartphones, Internet ${online ? "disponible" : "coupé"}`} className="w-full">
            {/* Liaison Internet */}
            <line x1={CLOUD.x} y1={CLOUD.y + 26} x2={BOX.x} y2={BOX.y - 44} stroke={online ? "#f5cb5c" : "#b91c1c"} strokeWidth="3" strokeDasharray={online ? "0" : "8 8"} />
            {online ? (
              <circle r="5" fill="#f5cb5c">
                <animateMotion dur="1.6s" repeatCount="indefinite" path={`M${CLOUD.x},${CLOUD.y + 26} L${BOX.x},${BOX.y - 44}`} />
              </circle>
            ) : (
              <g stroke="#ef4444" strokeWidth="5" strokeLinecap="round">
                <line x1={BOX.x - 14} y1="120" x2={BOX.x + 14} y2="148" />
                <line x1={BOX.x + 14} y1="120" x2={BOX.x - 14} y2="148" />
              </g>
            )}
            <g transform={`translate(${CLOUD.x - 90} ${CLOUD.y - 26})`}>
              <rect width="180" height="52" rx="26" fill={online ? "#333533" : "#242423"} stroke={online ? "#cfdbd5" : "#7f1d1d"} strokeWidth="2" />
              <text x="90" y="32" textAnchor="middle" fill={online ? "#e8eddf" : "#ef4444"} fontSize="17" fontWeight="700">{online ? "INTERNET" : "INTERNET COUPÉ"}</text>
            </g>

            {/* Liaisons locales boîtier ↔ téléphones : toujours actives */}
            {placed.map(({ w, x, y }, i) => (
              <g key={w.id}>
                <line x1={BOX.x} y1={BOX.y} x2={x} y2={y} stroke="#f5cb5c" strokeOpacity="0.45" strokeWidth="2" />
                <circle r="4" fill="#f5cb5c">
                  <animateMotion dur={`${1.4 + (i % 3) * 0.3}s`} repeatCount="indefinite" path={`M${x},${y} L${BOX.x},${BOX.y}`} />
                </circle>
              </g>
            ))}

            {/* Boîtier */}
            <g transform={`translate(${BOX.x - 80} ${BOX.y - 44})`}>
              <rect width="160" height="88" rx="8" fill="#f5cb5c" stroke="#e8eddf" strokeWidth="2" />
              <text x="80" y="38" textAnchor="middle" fill="#242423" fontSize="20" fontWeight="800">TEAMSITE</text>
              <text x="80" y="60" textAnchor="middle" fill="#242423" fontSize="13" fontWeight="600">BOÎTIER WI-FI LOCAL</text>
              <circle cx="146" cy="14" r="5" fill="#15803d">
                <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite" />
              </circle>
            </g>

            {/* Smartphones */}
            {placed.map(({ w, x, y }) => (
              <g key={w.id} transform={`translate(${x - 18} ${y - 30})`}>
                <rect width="36" height="60" rx="6" fill="#333533" stroke="#e8eddf" strokeWidth="2" />
                <rect x="5" y="8" width="26" height="40" rx="2" fill="#cfdbd5" />
                <text x="18" y="78" textAnchor="middle" fill="#e8eddf" fontSize="13" fontWeight="600">{w.name.split(" ")[0]}</text>
              </g>
            ))}
          </svg>
        </Card>

        <div className="flex flex-col gap-4">
          <Card title="État du réseau">
            <dl className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-2 font-semibold"><WifiIcon off={!online} /> Internet</dt>
                <dd className={`font-mono text-[13px] font-semibold uppercase ${online ? "text-emerald-800" : "text-red-700"}`}>{online ? "Disponible" : "Coupé"}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="font-semibold">Réseau local</dt>
                <dd className="font-mono text-[13px] font-semibold uppercase text-emerald-800">Actif</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="font-semibold">Smartphones connectés</dt>
                <dd className="font-display text-2xl font-extrabold">{phones.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="font-semibold">Actions en attente</dt>
                <dd className="font-display text-2xl font-extrabold">{s.pending}</dd>
              </div>
            </dl>
          </Card>
          <Card>
            <p className="mb-3 text-[15px] text-muted">
              {online
                ? "Coupez Internet : tâches, consignes, signalements et pointages continuent de circuler sur le chantier via le boîtier."
                : "Les échanges passent par le boîtier. Les actions sont mises en file et partiront au retour du réseau."}
            </p>
            {online ? <Button onClick={goOffline}>Couper Internet</Button> : <Button onClick={restoreConnection} disabled={s.syncing}>Restaurer la connexion</Button>}
          </Card>
        </div>
      </div>
    </>
  );
}
