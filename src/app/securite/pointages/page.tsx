"use client";

import { byId, teamName } from "@/data/demo";
import { useDemo } from "@/data/store";
import { Badge, Card, PageHeader, Table } from "@/components/ui";

export default function Pointages() {
  const s = useDemo();
  return (
    <>
      <PageHeader title="Historique des pointages" subtitle="Arrivées et départs par scan QR" />
      <Card>
        <Table
          head={["Date", "Ouvrier", "Équipe", "Arrivée", "Départ", "ONSS"]}
          rows={s.pointages.map((p) => {
            const w = byId(s.workers, p.worker);
            return [p.date, w.name, teamName(s.teams, w.team), p.in, p.out, <Badge key="o">{p.onss}</Badge>];
          })}
        />
      </Card>
    </>
  );
}
