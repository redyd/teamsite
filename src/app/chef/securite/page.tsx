"use client";

import { PageHeader } from "@/components/ui";
import { IncidentTable, PresenceTable } from "@/components/views";

export default function Securite() {
  return (
    <>
      <PageHeader title="Sécurité" subtitle="Incidents signalés par les ouvriers et personnes présentes" />
      <div className="flex flex-col gap-4">
        <IncidentTable title="Signalements du chantier" editable />
        <PresenceTable />
      </div>
    </>
  );
}
