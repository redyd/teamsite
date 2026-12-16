"use client";

// Vues partagées entre plusieurs espaces (chef, sécurité), branchées sur l'état partagé.
import { useState } from "react";
import { byId, deductionKey, fmtDuration, incidentStatuses, isPresent, teamName, workedMinutes, type Incident } from "@/data/demo";
import { setDeduction, setIncidentStatus, today, useDemo, useNow } from "@/data/store";
import { Badge, Button, Card, inputCls, Photo, Table } from "./ui";

// Temps presté + correction : le chef retire les minutes non prestées (transport de matériel, trajet…).
// end absent = ouvrier encore sur place, compté jusqu'à maintenant.
export function HoursCell({ date, worker, name, start, end }: { date: string; worker: string; name: string; start?: string; end?: string }) {
  const { deductions } = useDemo();
  const clock = useNow();
  const key = deductionKey(date, worker);
  const deducted = deductions?.[key] ?? 0;
  const [editing, setEditing] = useState(false);
  const [minutes, setMinutes] = useState(deducted || 15);
  const stop = end ?? clock;

  if (!start) return "—";
  if (editing) {
    return (
      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setDeduction(key, minutes);
          setEditing(false);
        }}
      >
        <div className="w-20 shrink-0">
          <input
            type="number"
            min={0}
            step={5}
            autoFocus
            aria-label={`Minutes à retirer pour ${name}`}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value) || 0)}
            className={`${inputCls} py-1.5`}
          />
        </div>
        <span className="text-muted">min</span>
        <Button type="submit" className="px-3 py-2 text-[15px]">OK</Button>
        <Button secondary className="px-3 py-2 text-[15px]" onClick={() => setEditing(false)}>Annuler</Button>
      </form>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <div className="min-w-[5.5rem]">
        <p className="font-semibold text-foreground">{stop ? fmtDuration(workedMinutes(start, stop, deducted)) : "…"}</p>
        {(deducted > 0 || !end) && (
          <p className="whitespace-nowrap text-[13px] text-muted">
            {[!end && "en cours", deducted > 0 && `−${deducted} min`].filter(Boolean).join(", ")}
          </p>
        )}
      </div>
      <Button
        secondary
        aria-label={`Retirer du temps à ${name}`}
        className="px-3 py-2 text-[15px] whitespace-nowrap"
        onClick={() => {
          setMinutes(deducted || 15);
          setEditing(true);
        }}
      >
        Retirer
      </Button>
    </div>
  );
}

export function PresenceTable() {
  const { workers, teams } = useDemo();
  const date = today();
  return (
    <Card title={`Présents sur le chantier : ${workers.filter(isPresent).length} / ${workers.length}`}>
      <Table
        head={["Ouvrier", "Équipe", "Métier", "Arrivée", "Départ", "Heures prestées", "Statut"]}
        rows={workers.map((w) => [
          w.name,
          teamName(teams, w.team),
          w.trade,
          w.checkIn ?? "—",
          w.checkOut ?? "—",
          <HoursCell key="h" date={date} worker={w.id} name={w.name} start={w.checkIn} end={w.checkOut} />,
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
