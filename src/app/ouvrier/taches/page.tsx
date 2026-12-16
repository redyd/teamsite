import { currentWorkerId, materialById, tasks } from "@/data/demo";
import { Badge, Button, Card, PageHeader } from "@/components/ui";

export default function MesTaches() {
  const myTasks = tasks.filter((t) => t.assignee === currentWorkerId);
  return (
    <>
      <PageHeader title="Mes tâches" subtitle="Aujourd'hui" />
      <div className="flex flex-col gap-4">
        {myTasks.map((t) => (
          <Card key={t.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-foreground">{t.title}</p>
                <p className="text-[15px] text-muted">{t.time} · {t.zone}</p>
              </div>
              <Badge>{t.status}</Badge>
            </div>
            {t.materials.length > 0 && (
              <ul className="mt-3 flex flex-col gap-1 text-[15px] text-foreground">
                {t.materials.map((id) => {
                  const m = materialById(id);
                  return <li key={id}>• {m.name}{m.delivery && <span className="font-semibold text-accent-text"> – {m.delivery}</span>}</li>;
                })}
              </ul>
            )}
            {t.status !== "Terminé" && <div className="mt-4"><Button large>Terminé</Button></div>}
          </Card>
        ))}
      </div>
    </>
  );
}
