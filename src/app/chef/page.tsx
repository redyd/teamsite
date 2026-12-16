import { incidents, materials, messages, present, site, tasks, teams, workers } from "@/data/demo";
import { Badge, Card, Item, List, PageHeader, Stat, stockStatus } from "@/components/ui";

export default function Dashboard() {
  const done = tasks.filter((t) => t.status === "Terminé").length;
  const alerts = materials.filter((m) => m.delivery || m.stock < m.min);
  return (
    <>
      <PageHeader title="Dashboard" subtitle={`${site.name} · ${site.date}`} />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Présents" value={`${present.length} / ${workers.length}`} />
        <Stat label="Tâches terminées" value={`${done} / ${tasks.length}`} />
        <Stat label="Incidents ouverts" value={incidents.filter((i) => i.status !== "Clôturé").length} />
        <Stat label="Alertes matériel" value={alerts.length} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Avancement par équipe">
          <List>
            {teams.map((t) => {
              const tt = tasks.filter((x) => x.team === t.id);
              const d = tt.filter((x) => x.status === "Terminé").length;
              return (
                <li key={t.id} className="py-3">
                  <div className="mb-1 flex justify-between text-[15px]"><span className="font-medium text-foreground">{t.name}</span><span className="text-muted">{d} / {tt.length}</span></div>
                  <div className="h-2 rounded-full bg-background"><div className="h-2 rounded-full bg-accent" style={{ width: `${(d / tt.length) * 100}%` }} /></div>
                </li>
              );
            })}
          </List>
        </Card>
        <Card title="Alertes matériel">
          <List>
            {alerts.map((m) => <Item key={m.id} title={m.name} meta={m.delivery ?? `${m.stock} ${m.unit} (min. ${m.min})`} right={<Badge>{stockStatus(m.stock, m.min)}</Badge>} />)}
          </List>
        </Card>
        <Card title="Derniers incidents">
          <List>
            {incidents.map((i) => <Item key={i.id} title={i.title} meta={`${i.time} · ${i.zone}`} right={<Badge>{i.status}</Badge>} />)}
          </List>
        </Card>
        <Card title="Derniers messages">
          <List>
            {messages.slice(-3).map((m) => <Item key={m.id} title={m.text} meta={`${m.author} · ${m.channel} · ${m.time}`} />)}
          </List>
        </Card>
      </div>
    </>
  );
}
