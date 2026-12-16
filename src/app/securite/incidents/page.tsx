import { PageHeader } from "@/components/ui";
import { IncidentTable } from "@/components/views";

export default function Incidents() {
  return (
    <>
      <PageHeader title="Incidents" subtitle="Dangers, accidents et matériel manquant" />
      <IncidentTable />
    </>
  );
}
