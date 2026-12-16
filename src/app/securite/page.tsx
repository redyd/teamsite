import { incidents, pointageHistory, present, site, workers } from "@/data/demo";
import { Badge, Card, Item, List, PageHeader, Stat } from "@/components/ui";

export default function Dashboard() {
  const open = incidents.filter((i) => i.status !== "Clôturé");
  return (
    <>
      <PageHeader title="Dashboard" subtitle={`${site.name} · ${site.date}`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Présents" value={`${present.length} / ${workers.length}`} hint="Liste d'évacuation" />
        <Stat label="Incidents ouverts" value={open.length} />
        <Stat label="Pointages ONSS envoyés" value={pointageHistory.filter((p) => p.onss === "Envoyé").length} />
        <Stat label="Erreurs ONSS" value={pointageHistory.filter((p) => p.onss === "Erreur").length} />
      </div>
      <Card title="Alertes en cours" className="mt-4">
        <List>
          {open.map((i) => <Item key={i.id} title={i.title} meta={`${i.type} · ${i.time} · ${i.zone} · ${i.reporter}`} right={<Badge>{i.severity}</Badge>} />)}
        </List>
      </Card>
    </>
  );
}
