import { PageHeader } from "@/components/ui";
import { PresenceTable } from "@/components/views";

export default function Presences() {
  return (
    <>
      <PageHeader title="Présences" subtitle="Pointages du jour" />
      <PresenceTable />
    </>
  );
}
