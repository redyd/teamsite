import { teams, workers } from "@/data/demo";
import { Badge, Card, Item, List, PageHeader } from "@/components/ui";

export default function Equipes() {
  return (
    <>
      <PageHeader title="Équipes" subtitle={`${teams.length} équipes · ${workers.length} ouvriers`} />
      <div className="grid gap-4 lg:grid-cols-3">
        {teams.map((t) => (
          <Card key={t.id} title={t.name}>
            <p className="mb-2 text-[15px] text-muted">Chef d&apos;équipe : {t.leader}</p>
            <List>
              {workers.filter((w) => w.team === t.id).map((w) => (
                <Item key={w.id} title={w.name} meta={`${w.trade} · ${w.language}`} right={<Badge>{w.checkIn ? "Présent" : "Absent"}</Badge>} />
              ))}
            </List>
          </Card>
        ))}
      </div>
    </>
  );
}
