import { currentWorkerId, incidents, workerById } from "@/data/demo";
import { Badge, Button, Card, Item, List, PageHeader } from "@/components/ui";

export default function Signalements() {
  const me = workerById(currentWorkerId);
  return (
    <>
      <PageHeader title="Signalements" subtitle="Photo, lieu, gravité : 3 gestes" />
      <div className="flex flex-col gap-4">
        <Card>
          <div className="flex flex-col gap-3">
            <Button large>Signaler un danger</Button>
            <Button large>Il manque du matériel</Button>
          </div>
        </Card>
        <Card title="Mes signalements">
          <List>
            {incidents.filter((i) => i.reporter === me.name).map((i) => (
              <Item key={i.id} title={i.title} meta={`${i.type} · ${i.time} · ${i.zone}`} right={<Badge>{i.status}</Badge>} />
            ))}
          </List>
        </Card>
      </div>
    </>
  );
}
