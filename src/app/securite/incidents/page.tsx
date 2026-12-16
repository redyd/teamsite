import { PageHeader } from "@/components/ui";
import { IncidentTable } from "@/components/views";

export default function Incidents() {
  return (
    <>
      <PageHeader title="Incidents" subtitle="Dangers et accidents signalés sur le chantier" />
      <div className="flex flex-col gap-4">
        <IncidentTable title="Alertes en cours" show="open" />
        <IncidentTable title="Résolus" show="resolved" />
      </div>
    </>
  );
}
