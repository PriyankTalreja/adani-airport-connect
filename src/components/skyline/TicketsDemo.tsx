import { AlertCircle, CheckCircle2, Clock4, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const tickets = [
  { id: "SKY-10428", subject: "Lost cabin bag — Flight 6E-2134", airport: "BOM", priority: "High", status: "Open", agent: "AI", sla: "12 min" },
  { id: "SKY-10427", subject: "Wheelchair request — gate B12", airport: "BOM", priority: "High", status: "Resolved", agent: "AI", sla: "—" },
  { id: "SKY-10426", subject: "Lounge access query — Adani Lounge", airport: "AMD", priority: "Low", status: "Open", agent: "AI", sla: "3 hr" },
  { id: "SKY-10425", subject: "Refund: cancelled flight AI-892", airport: "LKO", priority: "Med", status: "Escalated", agent: "Human", sla: "1 hr" },
  { id: "SKY-10424", subject: "DigiYatra enrollment help", airport: "JAI", priority: "Low", status: "Resolved", agent: "AI", sla: "—" },
  { id: "SKY-10423", subject: "Damaged baggage claim", airport: "TRV", priority: "High", status: "In Progress", agent: "Human", sla: "45 min" },
  { id: "SKY-10422", subject: "Pet travel documentation", airport: "GAU", priority: "Med", status: "Open", agent: "AI", sla: "2 hr" },
];

const statusColor = (s: string) => {
  if (s === "Resolved") return "bg-success/15 text-success border-success/30";
  if (s === "Escalated") return "bg-destructive/15 text-destructive border-destructive/30";
  if (s === "In Progress") return "bg-accent/15 text-accent border-accent/30";
  return "bg-primary/15 text-primary border-primary/30";
};

const priorityIcon = (p: string) => {
  if (p === "High") return <AlertCircle className="h-3.5 w-3.5 text-destructive" />;
  if (p === "Med") return <Clock4 className="h-3.5 w-3.5 text-accent" />;
  return <CheckCircle2 className="h-3.5 w-3.5 text-muted-foreground" />;
};

export const TicketsDemo = () => {
  const [q, setQ] = useState("");
  const filtered = tickets.filter((t) =>
    [t.id, t.subject, t.airport, t.status].join(" ").toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Service Desk</div>
          <div className="font-display font-semibold mt-1">Live Tickets · all airports</div>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tickets…"
            className="pl-9 h-9 bg-secondary/60 border-border text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto -mx-6 px-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border">
              <th className="text-left py-3 pr-4">Ticket</th>
              <th className="text-left py-3 pr-4">Subject</th>
              <th className="text-left py-3 pr-4">Airport</th>
              <th className="text-left py-3 pr-4">Priority</th>
              <th className="text-left py-3 pr-4">Status</th>
              <th className="text-left py-3 pr-4">Owner</th>
              <th className="text-right py-3">SLA</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-b border-border/50 hover:bg-secondary/40 transition-smooth">
                <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">{t.id}</td>
                <td className="py-3 pr-4">{t.subject}</td>
                <td className="py-3 pr-4 font-mono text-xs">{t.airport}</td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1.5 text-xs">
                    {priorityIcon(t.priority)} {t.priority}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span className={`text-[10px] font-mono uppercase px-2 py-1 rounded-md border ${statusColor(t.status)}`}>
                    {t.status}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span className={`text-xs font-medium ${t.agent === "AI" ? "text-primary" : "text-foreground"}`}>{t.agent}</span>
                </td>
                <td className="py-3 text-right font-mono text-xs text-muted-foreground">{t.sla}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
