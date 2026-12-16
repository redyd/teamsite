import { messages } from "@/data/demo";
import { Badge, Button, Card, Item, List, PageHeader } from "@/components/ui";

const channels = ["Chantier", "Gros œuvre", "Électricité", "Finitions"] as const;

export default function Communication() {
  return (
    <>
      <PageHeader title="Communication" subtitle="Fils par chantier et par équipe" />
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
        <div className="flex flex-col gap-4">
          {channels.map((c) => (
            <Card key={c} title={c}>
              <List>
                {messages.filter((m) => m.channel === c).map((m) => (
                  <Item key={m.id} title={m.text} meta={`${m.author} · ${m.time}`} right={m.important ? <Badge>Important</Badge> : undefined} />
                ))}
              </List>
            </Card>
          ))}
        </div>
        <Card title="Consigne à tous" className="h-fit">
          <div className="mb-3 min-h-24 rounded-[var(--radius-card)] border-[1.5px] border-border bg-background p-3 text-[15px] text-muted">Écrire une consigne en français… Elle sera traduite pour chaque ouvrier.</div>
          <div className="flex justify-end"><Button>Envoyer à tous</Button></div>
        </Card>
      </div>
    </>
  );
}
