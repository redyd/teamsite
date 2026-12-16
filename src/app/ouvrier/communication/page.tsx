import { messages } from "@/data/demo";
import { Badge, Card, PageHeader } from "@/components/ui";

// Ahmed voit le fil du chantier et celui de son équipe.
const channels = ["Chantier", "Gros œuvre"];

export default function Communication() {
  return (
    <>
      <PageHeader title="Communication" subtitle="Chantier et équipe Gros œuvre" />
      <div className="flex flex-col gap-3">
        {messages.filter((m) => channels.includes(m.channel)).map((m) => (
          <Card key={m.id}>
            <div className="mb-2 flex items-center justify-between gap-2 text-[15px]">
              <span className="font-medium text-foreground">{m.author}</span>
              <span className="text-muted">{m.channel} · {m.time}</span>
            </div>
            {m.translation ? (
              <>
                <p className="text-lg text-foreground" dir="rtl" lang="ar">{m.translation}</p>
                <p className="mt-2 text-[15px] text-muted">Original : {m.text}</p>
              </>
            ) : (
              <p className="text-foreground">{m.text}</p>
            )}
            {m.important && <div className="mt-2"><Badge>Important</Badge></div>}
          </Card>
        ))}
      </div>
    </>
  );
}
