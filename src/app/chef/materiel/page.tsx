"use client";

import { byId } from "@/data/demo";
import { closeMaterialReport, setStock, useDemo } from "@/data/store";
import { Badge, Button, Card, inputCls, Item, List, PageHeader, Photo, Table, stockStatus } from "@/components/ui";
import { Inventory } from "@/components/Inventory";

export default function Materiel() {
  const s = useDemo();
  return (
    <>
      <PageHeader title="Matériel et stocks" subtitle={`${s.materials.length} références`} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Signalements de matériel manquant">
          {s.materialReports.length === 0 ? <p className="text-muted">Aucun signalement.</p> : (
            <List>
              {s.materialReports.map((r) => {
                const m = byId(s.materials, r.material);
                return (
                  <li key={r.id} className="flex items-start justify-between gap-3 py-3">
                    <div>
                      <p className="font-semibold">{m.name} · {r.quantity} {m.unit}</p>
                      <p className="text-[15px] text-muted">{byId(s.workers, r.worker).name} · {r.time}</p>
                      <Photo src={r.photo} alt={`Photo : ${m.name} manquant`} />
                    </div>
                    {r.status === "Nouveau" ? <Button onClick={() => closeMaterialReport(r.id)}>Traité</Button> : <Badge>{r.status}</Badge>}
                  </li>
                );
              })}
            </List>
          )}
        </Card>
        <Card title="Livraisons">
          <List>
            {s.materials.filter((m) => m.delivery).map((m) => <Item key={m.id} title={m.name} meta={m.delivery} right={<Badge>{stockStatus(m.stock, m.min)}</Badge>} />)}
          </List>
        </Card>
      </div>
      <div className="mt-4"><Inventory /></div>
      <Card title="Stock" className="mt-4">
        <Table
          head={["Référence", "Stock", "Minimum", "Livraison", "Statut"]}
          rows={s.materials.map((m) => [
            m.name,
            <div key="q" className="flex items-center gap-2">
              <div className="w-24 shrink-0">
                <input
                  type="number"
                  min={0}
                  aria-label={`Stock de ${m.name}`}
                  value={m.stock}
                  onChange={(e) => setStock(m.id, Number(e.target.value) || 0)}
                  className={`${inputCls} py-1.5`}
                />
              </div>
              <span className="w-12 text-muted">{m.unit}</span>
            </div>,
            <span key="m" className="whitespace-nowrap">{m.min} {m.unit}</span>, m.delivery ?? "—",
            <Badge key="s">{stockStatus(m.stock, m.min)}</Badge>,
          ])}
        />
      </Card>
    </>
  );
}
