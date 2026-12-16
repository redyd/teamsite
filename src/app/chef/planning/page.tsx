import { teams } from "@/data/demo";
import { Card, PageHeader } from "@/components/ui";
import { TaskTable } from "@/components/views";

export default function Planning() {
  return (
    <>
      <PageHeader title="Planning et tâches" subtitle="Tâches du jour par équipe" />
      <div className="flex flex-col gap-4">
        {teams.map((team) => (
          <Card key={team.id} title={team.name}>
            <TaskTable filter={(t) => t.team === team.id} />
          </Card>
        ))}
      </div>
    </>
  );
}
