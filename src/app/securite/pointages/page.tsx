import { pointageHistory, teamById, workerById } from "@/data/demo";
import { Badge, Card, PageHeader, Table } from "@/components/ui";

export default function Pointages() {
  return (
    <>
      <PageHeader title="Historique des pointages" subtitle="Entrées et sorties par scan QR" />
      <Card>
        <Table
          head={["Date", "Ouvrier", "Équipe", "Entrée", "Sortie", "ONSS"]}
          rows={pointageHistory.map((p) => {
            const w = workerById(p.worker);
            return [p.date, w.name, teamById(w.team).name, p.in, p.out, <Badge key="o">{p.onss}</Badge>];
          })}
        />
      </Card>
    </>
  );
}
