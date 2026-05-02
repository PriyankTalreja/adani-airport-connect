import { PhoneCall, MessageSquare, BarChart3, BookOpen, Languages, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: PhoneCall,
    title: "Real-Time Voice Agent",
    desc: "Sub-300ms speech-to-speech via ElevenLabs Scribe + Lovable AI. Handles flight status, gate changes, lost baggage and rebooking with natural barge-in.",
    tag: "Voice",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Chat Assistant",
    desc: "WhatsApp, web, in-app and kiosk. Streaming responses, image understanding for boarding passes, and seamless handoff to human agents.",
    tag: "Chat",
  },
  {
    icon: BarChart3,
    title: "Supervisor Command Deck",
    desc: "Live queue, sentiment heatmap, AHT, CSAT, abandonment & call summaries. Drill into any conversation in one click.",
    tag: "Analytics",
  },
  {
    icon: BookOpen,
    title: "Airport Knowledge Graph",
    desc: "Synced with AODB, flight schedules, lounge inventory and DigiYatra. Auto-updates when ops publish new SOPs.",
    tag: "Knowledge",
  },
  {
    icon: Languages,
    title: "12+ Indian Languages",
    desc: "Hindi, Marathi, Gujarati, Tamil, Telugu, Kannada, Malayalam, Bengali, Punjabi, Assamese, Odia & English with code-mix tolerance.",
    tag: "Localization",
  },
  {
    icon: ShieldCheck,
    title: "DPDP & BCAS Aligned",
    desc: "India-resident data, PII redaction, role-based access, full audit trail and SOC 2 + ISO 27001 controls baked in.",
    tag: "Compliance",
  },
];

export const Capabilities = () => {
  return (
    <section id="capabilities" className="py-24 relative">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">02 — Capabilities</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Built for the scale of <span className="text-gradient-primary">220 million passengers</span>.
          </h2>
          <p className="text-muted-foreground text-lg">
            Every module ships production-ready and integrates with your existing CRM, AODB and ITSM stack.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-7 group hover:border-primary/40 transition-smooth hover:-translate-y-1"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-2 py-1 rounded-md bg-secondary/60 border border-border">
                  {item.tag}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
