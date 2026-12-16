"use client";

import { byId, isPresent } from "@/data/demo";
import { useDemo } from "@/data/store";
import { Badge, Card, Item, List, PageHeader } from "@/components/ui";

export default function Equipes() {
  const { workers, tasks, teams } = useDemo();
  return (
    <>
      <PageHeader title="Équipes" subtitle={`${teams.length} équipes · ${workers.length} ouvriers`} />
      <div className="grid gap-4 lg:grid-cols-3">
        {teams.map((t) => (
          <Card key={t.id} title={t.name}>
            <p className="mb-2 text-[15px] text-muted">Chef d&apos;équipe : {t.leader ? byId(workers, t.leader).name : "—"}</p>
            <List>
              {workers.filter((w) => w.team === t.id).map((w) => {
                const open = tasks.filter((x) => x.assignee === w.id && x.status !== "Terminé").length;
                return (
                  <Item key={w.id} title={w.name} meta={`${w.trade} · ${w.language} · ${open} tâche(s) à faire`} right={<Badge>{isPresent(w) ? "Présent" : w.checkOut ? "Parti" : "Absent"}</Badge>} />
                );
              })}
            </List>
          </Card>
        ))}
      </div>
    </>
  );
}
