"use client";

// Vues partagées entre plusieurs espaces (chef, sécurité), branchées sur l'état partagé.
import { byId, incidentStatuses, isPresent, teamName, type Incident } from "@/data/demo";
import { setIncidentStatus, useDemo } from "@/data/store";
import { Badge, Card, inputCls, Photo, Table } from "./ui";

export function PresenceTable() {
  const { workers, teams } = useDemo();
  return (
    <Card title={`Présents sur le chantier : ${workers.filter(isPresent).length} / ${workers.length}`}>
      <Table
        head={["Ouvrier", "Équipe", "Métier", "Arrivée", "Départ", "Statut"]}
        rows={workers.map((w) => [
          w.name,
          teamName(teams, w.team),
          w.trade,
          w.checkIn ?? "—",
          w.checkOut ?? "—",
          <Badge key="s">{isPresent(w) ? "Présent" : w.checkOut ? "Parti" : "Absent"}</Badge>,
        ])}
      />
    </Card>
  );
}

// editable : le chef peut changer le statut ; Marc consulte.
export function IncidentTable({ title = "Incidents", editable = false, show = "all" }: { title?: string; editable?: boolean; show?: "all" | "open" | "resolved" }) {
  const { incidents, workers } = useDemo();
  const list = show === "all" ? incidents : incidents.filter((i) => (i.status === "Résolu") === (show === "resolved"));
  return (
    <Card title={`${title} (${list.length})`}>
      {list.length === 0 ? (
        <p className="text-muted">Aucun incident.</p>
      ) : (
        <Table
          head={["Heure", "Type", "Description", "Zone", "Signalé par", "Gravité", "Photo", "Statut"]}
          rows={list.map((i) => [
            i.time, i.type, i.title, i.zone, byId(workers, i.reporter).name,
            <Badge key="g">{i.severity}</Badge>,
            i.photo ? <Photo key="p" src={i.photo} alt={`Photo : ${i.title}`} /> : "—",
            editable ? (
              <select
                key="s"
                aria-label={`Statut de l'incident ${i.title}`}
                value={i.status}
                onChange={(e) => setIncidentStatus(i.id, e.target.value as Incident["status"])}
                className={`${inputCls} min-w-40 py-1.5`}
              >
                {incidentStatuses.map((s) => <option key={s}>{s}</option>)}
              </select>
            ) : (
              <Badge key="s">{i.status}</Badge>
            ),
          ])}
        />
      )}
    </Card>
  );
}
