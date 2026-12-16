"use client";

import { byId, teamName } from "@/data/demo";
import { useDemo } from "@/data/store";
import { Badge, Card, PageHeader, Table } from "@/components/ui";
import { HoursCell } from "@/components/views";

export default function Pointages() {
  const s = useDemo();
  return (
    <>
      <PageHeader title="Historique des pointages" subtitle="Arrivées et départs par scan QR" />
      <Card>
        <Table
          head={["Date", "Ouvrier", "Équipe", "Arrivée", "Départ", "Heures prestées", "ONSS"]}
          rows={s.pointages.map((p) => {
            const w = byId(s.workers, p.worker);
            return [
              p.date, w.name, teamName(s.teams, w.team), p.in, p.out,
              <HoursCell key="h" date={p.date} worker={p.worker} name={w.name} start={p.in} end={p.out === "—" ? undefined : p.out} />,
              <Badge key="o">{p.onss}</Badge>,
            ];
          })}
        />
      </Card>
    </>
  );
}
