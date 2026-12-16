import { materials } from "@/data/demo";
import { Badge, Card, PageHeader, Table, stockStatus } from "@/components/ui";

export default function Materiel() {
  return (
    <>
      <PageHeader title="Matériel et stocks" subtitle={`${materials.length} références`} />
      <Card>
        <Table
          head={["Référence", "Stock", "Minimum", "Livraison", "Statut"]}
          rows={materials.map((m) => [
            m.name, `${m.stock} ${m.unit}`, `${m.min} ${m.unit}`, m.delivery ?? "—",
            <Badge key="s">{stockStatus(m.stock, m.min)}</Badge>,
          ])}
        />
      </Card>
    </>
  );
}
