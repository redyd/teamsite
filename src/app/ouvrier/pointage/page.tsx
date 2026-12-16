import { currentWorkerId, pointageHistory, workerById } from "@/data/demo";
import { Button, Card, Item, List, PageHeader } from "@/components/ui";

export default function Pointage() {
  const me = workerById(currentWorkerId);
  return (
    <>
      <PageHeader title="Pointage" subtitle="Scanner le QR code à l'entrée du chantier" />
      <div className="flex flex-col gap-4">
        <Card>
          <div className="mb-4 flex aspect-square items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed border-muted/40 bg-background text-muted">
            Caméra – scan QR (simulé)
          </div>
          <p className="mb-3 text-center text-muted">{me.checkIn ? `Entrée : ${me.checkIn}` : "Pas encore pointé"}</p>
          <Button large>{me.checkIn ? "Pointer la sortie" : "Pointer l'entrée"}</Button>
        </Card>
        <Card title="Mon historique">
          <List>
            {pointageHistory.filter((p) => p.worker === me.id).map((p) => (
              <Item key={p.date} title={p.date} meta={`Entrée ${p.in} · Sortie ${p.out}`} />
            ))}
          </List>
        </Card>
      </div>
    </>
  );
}
