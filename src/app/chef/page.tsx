"use client";

import Link from "next/link";
import { byId, channelName, isPresent, site } from "@/data/demo";
import { useDemo } from "@/data/store";
import { Badge, Card, Item, List, PageHeader, Stat, stockStatus } from "@/components/ui";

export default function Dashboard() {
  const s = useDemo();
  const count = (st: string) => s.tasks.filter((t) => t.status === st).length;
  const openIncidents = s.incidents.filter((i) => i.status !== "Résolu");
  const newReports = s.materialReports.filter((r) => r.status === "Nouveau");
  const lowStock = s.materials.filter((m) => m.stock < m.min);
  return (
    <>
      <PageHeader title="Dashboard" subtitle={`${site.name} · ${site.date}`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Présents" value={`${s.workers.filter(isPresent).length} / ${s.workers.length}`} />
        <Stat label="Tâches terminées" value={`${count("Terminé")} / ${s.tasks.length}`} hint={`${count("En cours")} en cours · ${count("Bloqué")} bloquée(s)`} />
        <Stat label="Signalements" value={openIncidents.length + newReports.length} hint={`${openIncidents.length} incident(s) · ${newReports.length} matériel`} />
        <Stat label="Matériel" value={lowStock.length} hint={`stock bas ou rupture · ${s.materials.filter((m) => m.delivery).length} livraison(s) attendue(s)`} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Avancement par équipe">
          <List>
            {s.teams.map((t) => {
              const tt = s.tasks.filter((x) => x.team === t.id);
              const d = tt.filter((x) => x.status === "Terminé").length;
              return (
                <li key={t.id} className="py-3">
                  <div className="mb-1 flex justify-between text-[15px]"><span className="font-medium text-foreground">{t.name}</span><span className="text-muted">{d} / {tt.length}</span></div>
                  <div className="h-2 rounded-full bg-background"><div className="h-2 rounded-full bg-accent" style={{ width: `${tt.length ? (d / tt.length) * 100 : 0}%` }} /></div>
                </li>
              );
            })}
          </List>
        </Card>
        <Card title="Alertes matériel">
          <List>
            {newReports.map((r) => (
              <Item key={r.id} title={`Manque : ${byId(s.materials, r.material).name}`} meta={`${byId(s.workers, r.worker).name} · ${r.time} · ${r.quantity} ${byId(s.materials, r.material).unit}`} right={<Badge>{r.status}</Badge>} />
            ))}
            {s.materials.filter((m) => m.delivery || m.stock < m.min).map((m) => (
              <Item key={m.id} title={m.name} meta={m.delivery ?? `${m.stock} ${m.unit} (min. ${m.min})`} right={<Badge>{stockStatus(m.stock, m.min)}</Badge>} />
            ))}
          </List>
          <Link href="/chef/materiel" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Gérer le matériel</Link>
        </Card>
        <Card title="Derniers incidents">
          <List>
            {s.incidents.slice(0, 4).map((i) => <Item key={i.id} title={i.title} meta={`${i.time} · ${i.zone} · ${byId(s.workers, i.reporter).name}`} right={<Badge>{i.status}</Badge>} />)}
          </List>
          <Link href="/chef/securite" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Voir la sécurité</Link>
        </Card>
        <Card title="Derniers messages">
          <List>
            {s.messages.slice(-3).reverse().map((m) => <Item key={m.id} title={m.text} meta={`${m.author} · ${channelName(m.channel, s.teams)} · ${m.time}`} />)}
          </List>
        </Card>
      </div>
    </>
  );
}
