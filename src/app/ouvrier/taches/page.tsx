"use client";

import { useState } from "react";
import { byId, currentWorkerId, type TaskStatus } from "@/data/demo";
import { setTaskStatus, useDemo } from "@/data/store";
import { Badge, Button, Card, Choice, PageHeader } from "@/components/ui";

const statuses = ["À faire", "En cours", "Terminé"] as const satisfies readonly TaskStatus[];
const reasons = ["Matériel manquant", "Zone inaccessible", "Autre"] as const;

export default function MesTaches() {
  const s = useDemo();
  const [blocking, setBlocking] = useState<string | null>(null); // id de la tâche en cours de blocage
  const myTasks = s.tasks.filter((t) => t.assignee === currentWorkerId);
  return (
    <>
      <PageHeader title="Mes tâches" subtitle="Aujourd'hui" />
      <div className="flex flex-col gap-4">
        {myTasks.map((t) => (
          <Card key={t.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-foreground">{t.title}</p>
                <p className="text-[15px] text-muted">{t.time} · {t.zone}</p>
              </div>
              <Badge>{t.status}</Badge>
            </div>
            <p className="mt-3 text-foreground">{t.description}</p>
            {t.materials.length > 0 && (
              <>
                <p className="eyebrow mt-4 mb-1 text-muted">Matériel</p>
                <ul className="flex flex-col gap-1 text-[15px] text-foreground">
                  {t.materials.map((id) => {
                    const m = byId(s.materials, id);
                    return <li key={id}>• {m.name}{m.delivery && <span className="font-semibold text-accent-text"> – {m.delivery}</span>}</li>;
                  })}
                </ul>
              </>
            )}
            {t.status === "Bloqué" && (
              <p className="mt-4 rounded-[var(--radius-badge)] bg-red-700 px-3 py-2 font-semibold text-white">Bloquée : {t.blockedReason}</p>
            )}
            <div className="mt-4">
              <Choice label={`Statut de ${t.title}`} options={statuses} value={t.status === "Bloqué" ? undefined : t.status} onChange={(v) => setTaskStatus(t.id, v)} />
            </div>
            {blocking === t.id ? (
              <div className="mt-3 flex flex-col gap-2">
                <p className="eyebrow text-muted">Pourquoi est-elle bloquée ?</p>
                <Choice label="Raison du blocage" options={reasons} onChange={(r) => { setTaskStatus(t.id, "Bloqué", r); setBlocking(null); }} />
                <Button secondary onClick={() => setBlocking(null)}>Annuler</Button>
              </div>
            ) : (
              t.status !== "Bloqué" && t.status !== "Terminé" && (
                <Button secondary className="mt-3 w-full" onClick={() => setBlocking(t.id)}>⚠ Tâche bloquée</Button>
              )
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
