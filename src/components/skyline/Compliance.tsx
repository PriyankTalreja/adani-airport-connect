import { Lock, Server, FileCheck, Eye } from "lucide-react";

const items = [
  { icon: Lock, title: "DPDP Act 2023", desc: "Consent capture, purpose limitation & right-to-erase workflows." },
  { icon: Server, title: "India Data Residency", desc: "All inference & storage in Mumbai / Hyderabad regions." },
  { icon: FileCheck, title: "ISO 27001 + SOC 2", desc: "Annual audits, penetration tests, incident response SLAs." },
  { icon: Eye, title: "PII Redaction", desc: "Live masking of PNR, Aadhaar, card & passport in transcripts." },
];

export const Compliance = () => {
  return (
    <section id="compliance" className="py-24">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">04 — Trust</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-5">
              Built for <span className="text-gradient-primary">regulated infrastructure</span>.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Aviation is critical infrastructure. Skyline AI is engineered to satisfy DGCA, BCAS,
              MoCA and DPDP Act requirements out of the box — no retrofitting needed.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-xl glass-card">
              <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-mono">99.95% uptime SLA · 24×7 NOC in Mumbai</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {items.map((it) => (
              <div key={it.title} className="glass-card rounded-2xl p-6 hover:border-accent/40 transition-smooth">
                <div className="h-10 w-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                  <it.icon className="h-4 w-4 text-accent" />
                </div>
                <h3 className="font-display font-semibold mb-1.5">{it.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
