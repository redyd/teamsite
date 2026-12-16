import { PageHeader } from "@/components/ui";
import { IncidentTable, PresenceTable } from "@/components/views";

export default function Securite() {
  return (
    <>
      <PageHeader title="Sécurité" subtitle="Signalements et personnes présentes" />
      <div className="flex flex-col gap-4">
        <IncidentTable title="Signalements du chantier" />
        <PresenceTable />
      </div>
    </>
  );
}
