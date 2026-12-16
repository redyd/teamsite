import Link from "next/link";
import { currentWorkerId, messages, site, tasks, workerById } from "@/data/demo";
import { Badge, Card, Item, List, PageHeader } from "@/components/ui";

export default function Accueil() {
  const me = workerById(currentWorkerId);
  const myTasks = tasks.filter((t) => t.assignee === me.id);
  const lastImportant = messages.findLast((m) => m.important);
  return (
    <>
      <PageHeader title={`Bonjour ${me.name.split(" ")[0]}`} subtitle={`${site.date} · ${site.name}`} />
      <div className="flex flex-col gap-4">
        <Card title="Pointage">
          <p className="text-muted">{me.checkIn ? `Entrée enregistrée à ${me.checkIn}` : "Pas encore pointé"}</p>
        </Card>
        {lastImportant && (
          <Card title="Consigne importante" className="border-2 border-foreground shadow-[6px_6px_0_#242423]">
            <p className="text-lg text-foreground" dir="rtl" lang="ar">{lastImportant.translation}</p>
            <p className="mt-2 text-[15px] text-muted">{lastImportant.text}</p>
          </Card>
        )}
        <Card title={`Mes tâches du jour (${myTasks.length})`}>
          <List>
            {myTasks.map((t) => <Item key={t.id} title={t.title} meta={`${t.time} · ${t.zone}`} right={<Badge>{t.status}</Badge>} />)}
          </List>
          <Link href="/ouvrier/taches" className="mt-2 block font-semibold text-accent-text underline underline-offset-4">Voir le détail</Link>
        </Card>
      </div>
    </>
  );
}
