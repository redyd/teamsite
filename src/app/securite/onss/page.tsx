import { pointageHistory, workerById } from "@/data/demo";
import { Badge, Button, Card, PageHeader, Table } from "@/components/ui";

export default function Onss() {
  return (
    <>
      <PageHeader title="Transmission ONSS" subtitle="Check In and Out at Work" />
      <div className="flex flex-col gap-4">
        <Card>
          <p className="text-[15px] text-muted">
            Maquette : aucune connexion réelle au service de l&apos;ONSS. Cet écran n&apos;est ni conforme ni certifié.
          </p>
          <div className="mt-4"><Button>Transmettre les pointages</Button></div>
        </Card>
        <Card title="Déclarations">
          <Table
            head={["Date", "Ouvrier", "Entrée", "Sortie", "Statut"]}
            rows={pointageHistory.map((p) => [p.date, workerById(p.worker).name, p.in, p.out, <Badge key="o">{p.onss}</Badge>])}
          />
        </Card>
      </div>
    </>
  );
}
