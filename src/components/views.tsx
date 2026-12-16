// Vues partagées entre plusieurs espaces (chef, sécurité).
import { incidents, present, tasks, teamById, workerById, workers } from "@/data/demo";
import { Badge, Card, Table } from "./ui";

export function PresenceTable() {
  return (
    <Card title={`Présents sur le chantier : ${present.length} / ${workers.length}`}>
      <Table
        head={["Ouvrier", "Équipe", "Métier", "Entrée", "Statut"]}
        rows={workers.map((w) => [
          w.name,
          teamById(w.team).name,
          w.trade,
          w.checkIn ?? "—",
          <Badge key="s">{w.checkIn && !w.checkOut ? "Présent" : "Absent"}</Badge>,
        ])}
      />
    </Card>
  );
}

export function IncidentTable({ title = "Incidents" }: { title?: string }) {
  return (
    <Card title={title}>
      <Table
        head={["Heure", "Type", "Description", "Zone", "Signalé par", "Gravité", "Statut"]}
        rows={incidents.map((i) => [
          i.time, i.type, i.title, i.zone, i.reporter,
          <Badge key="g">{i.severity}</Badge>,
          <Badge key="s">{i.status}</Badge>,
        ])}
      />
    </Card>
  );
}

export function TaskTable({ filter }: { filter?: (t: (typeof tasks)[number]) => boolean }) {
  return (
    <Table
      head={["Heure", "Tâche", "Zone", "Équipe", "Assigné à", "Statut"]}
      rows={tasks.filter(filter ?? (() => true)).map((t) => [
        t.time, t.title, t.zone, teamById(t.team).name, workerById(t.assignee).name,
        <Badge key="s">{t.status}</Badge>,
      ])}
    />
  );
}
