import { TrendingUp, TrendingDown, Activity, Users, Clock, Smile } from "lucide-react";

const kpis = [
  { icon: Activity, label: "Live Conversations", value: "1,284", delta: "+12%", up: true },
  { icon: Clock, label: "Avg Handle Time", value: "1m 42s", delta: "-23%", up: true },
  { icon: Smile, label: "CSAT", value: "4.7 / 5", delta: "+0.3", up: true },
  { icon: Users, label: "Auto-Resolution", value: "82.1%", delta: "+8%", up: true },
];

const queue = [
  { airport: "Mumbai (BOM)", calls: 412, chats: 980, sent: 84, color: "from-primary to-accent" },
  { airport: "Ahmedabad (AMD)", calls: 198, chats: 540, sent: 78, color: "from-primary to-primary" },
  { airport: "Lucknow (LKO)", calls: 142, chats: 320, sent: 81, color: "from-accent to-accent" },
  { airport: "Mangaluru (IXE)", calls: 88, chats: 210, sent: 76, color: "from-primary to-accent" },
  { airport: "Jaipur (JAI)", calls: 122, chats: 280, sent: 80, color: "from-accent to-primary" },
  { airport: "Guwahati (GAU)", calls: 64, chats: 150, sent: 88, color: "from-primary to-accent" },
  { airport: "T'puram (TRV)", calls: 92, chats: 195, sent: 79, color: "from-accent to-primary" },
];

const topics = [
  { name: "Flight Status", pct: 38 },
  { name: "Baggage", pct: 22 },
  { name: "Check-in / DigiYatra", pct: 15 },
  { name: "Lounge & F&B", pct: 11 },
  { name: "Lost & Found", pct: 8 },
  { name: "Other", pct: 6 },
];

export const AnalyticsDemo = () => {
  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="glass-card rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <k.icon className="h-4 w-4 text-primary" />
              <span className={`text-[10px] font-mono flex items-center gap-1 ${k.up ? "text-success" : "text-destructive"}`}>
                {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {k.delta}
              </span>
            </div>
            <div className="font-display text-2xl font-bold">{k.value}</div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Queue per airport */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">By Airport</div>
              <div className="font-display font-semibold mt-1">Live Queue & Sentiment</div>
            </div>
            <span className="text-[10px] font-mono text-success">● LIVE</span>
          </div>
          <div className="space-y-3">
            {queue.map((q) => (
              <div key={q.airport} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-mono">{q.airport}</span>
                  <span className="text-muted-foreground">
                    <span className="text-foreground">{q.calls}</span> calls · <span className="text-foreground">{q.chats}</span> chats · sentiment <span className="text-accent">{q.sent}</span>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${q.color} rounded-full`} style={{ width: `${q.sent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topics */}
        <div className="glass-card rounded-2xl p-6">
          <div className="mb-5">
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Last 24 Hours</div>
            <div className="font-display font-semibold mt-1">Conversation Topics</div>
          </div>
          <div className="space-y-4">
            {topics.map((t) => (
              <div key={t.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{t.name}</span>
                  <span className="font-mono text-muted-foreground">{t.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: `${t.pct * 2.5}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-border grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="font-display text-xl font-bold text-gradient-gold">0.6%</div>
              <div className="text-[10px] font-mono text-muted-foreground mt-1">Abandonment</div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-gradient-gold">94%</div>
              <div className="text-[10px] font-mono text-muted-foreground mt-1">First Contact</div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-gradient-gold">11s</div>
              <div className="text-[10px] font-mono text-muted-foreground mt-1">Avg Wait</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
