"use client";

import Link from "next/link";
import { byId, isPresent, ONSS_SENT, site } from "@/data/demo";
import { useDemo } from "@/data/store";
import { Badge, Card, Item, List, PageHeader, Stat } from "@/components/ui";

export default function Dashboard() {
  const s = useDemo();
  const open = s.incidents.filter((i) => i.status !== "Résolu");
  const present = s.workers.filter(isPresent);
  return (
    <>
      <PageHeader title="Dashboard" subtitle={`${site.name} · ${site.date}`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Présents" value={`${present.length} / ${s.workers.length}`} hint="Liste d'évacuation" />
        <Stat label="Alertes en cours" value={open.length} hint={`${open.filter((i) => i.status === "Nouveau").length} nouvelle(s)`} />
        <Stat label="Pointages ONSS envoyés" value={s.pointages.filter((p) => p.onss === ONSS_SENT).length} hint="Simulation, rien n'est transmis" />
        <Stat label="À transmettre" value={s.pointages.filter((p) => p.onss !== ONSS_SENT).length} hint="En attente ou en erreur" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Alertes de sécurité">
          {open.length === 0 ? <p className="text-muted">Aucune alerte en cours.</p> : (
            <List>
              {open.map((i) => (
                <Item key={i.id} title={`⚠ ${i.title}`} meta={`${i.time} · ${i.zone} · ${byId(s.workers, i.reporter).name} · ${i.status}`} right={<Badge>{i.severity}</Badge>} />
              ))}
            </List>
          )}
          <Link href="/securite/incidents" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Tous les incidents</Link>
        </Card>
        <Card title="Derniers pointages">
          <List>
            {s.pointages.slice(0, 5).map((p) => (
              <Item key={p.id} title={byId(s.workers, p.worker).name} meta={`${p.date} · arrivée ${p.in} · départ ${p.out}`} right={<Badge>{p.onss}</Badge>} />
            ))}
          </List>
          <Link href="/securite/presences" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Voir les présents</Link>
        </Card>
      </div>
    </>
  );
}
