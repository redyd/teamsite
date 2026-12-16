"use client";

import Link from "next/link";
import { useMemo } from "react";
import { isLate, TODAY, fmtDate } from "@/data/demo";
import { useGlobal } from "@/data/store";
import { computeAlerts, openAlerts, present, progress, siteAttention, siteTasks, siteTeams } from "@/data/supervision";
import { Badge, Card, Item, List, PageHeader, Progress, Stat } from "@/components/ui";

export default function Dashboard() {
  const s = useGlobal();
  const alerts = useMemo(() => computeAlerts(s), [s]);
  const open = openAlerts(alerts);
  const count = (st: string) => s.tasks.filter((t) => t.status === st).length;
  const waiting = count("À faire") + count("Bloqué");
  const material = open.filter((a) => a.type === "Manque de matériel" || a.type === "Retard de livraison");

  return (
    <>
      <PageHeader eyebrow="Thomas · Conducteur de travaux" title="Tableau de bord" subtitle={`Vue globale de ${s.sites.length} chantiers · ${fmtDate(TODAY)}`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Chantiers supervisés" value={s.sites.length} hint={`${s.sites.filter((x) => x.status === "En cours" || x.status === "En retard").length} en cours`} />
        <Stat label="Équipes" value={s.teams.length} hint={`${s.workers.length} ouvriers au total`} />
        <Stat label="Ouvriers présents" value={`${present(s).length} / ${s.workers.length}`} />
        <Stat label="Incidents ouverts" value={s.incidents.filter((i) => i.status !== "Résolu").length} hint={`${open.length} alerte(s) à traiter`} />
        <Stat label="Tâches terminées" value={count("Terminé")} hint={`sur ${s.tasks.length} tâches`} />
        <Stat label="Tâches en cours" value={count("En cours")} />
        <Stat label="Tâches en attente" value={waiting} hint={`dont ${count("Bloqué")} bloquée(s) · ${s.tasks.filter(isLate).length} en retard`} />
        <Stat label="Alertes matériel" value={material.length} hint="manques et livraisons" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Avancement des chantiers">
          {s.sites.map((x) => {
            const p = progress(siteTasks(s, x.id));
            const att = siteAttention(s, alerts, x.id);
            return (
              <Progress
                key={x.id}
                label={<>{x.name} {att.needsAttention && <span className="ml-1"><Badge>Attention</Badge></span>}</>}
                done={p.done}
                total={p.total}
                hint={p.total ? undefined : x.status}
              />
            );
          })}
        </Card>
        <Card title="Avancement des équipes">
          {s.sites.flatMap((x) => siteTeams(s, x.id).map((t) => {
            const p = progress(s.tasks.filter((k) => k.team === t.id));
            return <Progress key={t.id} label={`${t.name} · ${x.name.split(" ").at(-1)}`} done={p.done} total={p.total} />;
          }))}
        </Card>
        <Card title="Chantiers à surveiller">
          <List>
            {s.sites.map((x) => ({ x, att: siteAttention(s, alerts, x.id) })).filter(({ att }) => att.needsAttention).map(({ x, att }) => (
              <Item key={x.id} title={x.name} meta={`${att.high} alerte(s) haute(s) · ${att.late} tâche(s) en retard`} right={<Badge>{x.status}</Badge>} />
            ))}
          </List>
          <Link href="/conducteur/chantiers" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Voir les chantiers</Link>
        </Card>
        <Card title="Matériel et livraisons">
          <List>
            {material.slice(0, 6).map((a) => (
              <Item key={a.key} title={a.title} meta={`${s.sites.find((x) => x.id === a.site)?.name ?? "—"} · ${a.detail}`} right={<Badge>{a.severity}</Badge>} />
            ))}
          </List>
          <Link href="/conducteur/materiel" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Matériel et ressources</Link>
        </Card>
        <Card title="Dernières alertes" className="lg:col-span-2">
          <List>
            {open.filter((a) => a.severity === "Haute").concat(open.filter((a) => a.severity !== "Haute")).slice(0, 6).map((a) => (
              <Item key={a.key} title={`${a.type} · ${a.title}`} meta={`${s.sites.find((x) => x.id === a.site)?.name ?? "—"} · ${a.detail}`} right={<Badge>{a.status}</Badge>} />
            ))}
          </List>
          <Link href="/conducteur/alertes" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Toutes les alertes</Link>
        </Card>
      </div>
    </>
  );
}
