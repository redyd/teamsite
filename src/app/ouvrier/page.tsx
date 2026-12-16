"use client";

import Link from "next/link";
import { byId, currentWorkerId, site } from "@/data/demo";
import { useDemo } from "@/data/store";
import { Badge, Card, Item, List, PageHeader } from "@/components/ui";

export default function Accueil() {
  const s = useDemo();
  const me = byId(s.workers, currentWorkerId);
  const myTasks = s.tasks.filter((t) => t.assignee === me.id);
  const lastImportant = s.messages.findLast((m) => m.important && (m.channel === "all" || m.channel === me.team));
  return (
    <>
      <PageHeader title={`Bonjour ${me.name.split(" ")[0]}`} subtitle={`${site.date} · ${site.name}`} />
      <div className="flex flex-col gap-4">
        <Link href="/ouvrier/pointage" className="block">
          <Card title="Pointage">
            <p className="text-muted">
              {me.checkOut ? `Journée terminée : ${me.checkIn} – ${me.checkOut}` : me.checkIn ? `Arrivée enregistrée à ${me.checkIn}` : "Pas encore pointé · Scanner le QR code"}
            </p>
          </Card>
        </Link>
        {lastImportant && (
          <Link href="/ouvrier/communication" className="block">
            <Card title="Consigne importante" className="border-2 border-foreground shadow-[6px_6px_0_#242423]">
              <div className="flex items-start gap-3">
                {lastImportant.picto && <span aria-hidden className="text-4xl">{lastImportant.picto}</span>}
                <p className="text-lg text-foreground" dir="rtl" lang="ar">{lastImportant.translations?.ar ?? lastImportant.text}</p>
              </div>
              <p className="mt-2 text-[15px] text-muted">{lastImportant.text}</p>
            </Card>
          </Link>
        )}
        <Card title={`Mes tâches du jour (${myTasks.filter((t) => t.status === "Terminé").length}/${myTasks.length})`}>
          <List>
            {myTasks.map((t) => <Item key={t.id} title={t.title} meta={`${t.time} · ${t.zone}`} right={<Badge>{t.status}</Badge>} />)}
          </List>
          <Link href="/ouvrier/taches" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Voir le détail</Link>
        </Card>
      </div>
    </>
  );
}
