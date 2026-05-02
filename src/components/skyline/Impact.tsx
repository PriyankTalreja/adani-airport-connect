import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const phases = [
  { phase: "Phase 1", weeks: "Weeks 1–4", title: "Mumbai T2 Pilot", desc: "Deploy voice + chat for top 20 intents. Shadow-mode against existing IVR." },
  { phase: "Phase 2", weeks: "Weeks 5–10", title: "Production Cut-over", desc: "Full traffic on Skyline AI at BOM. Supervisor dashboard live for ops team." },
  { phase: "Phase 3", weeks: "Weeks 11–20", title: "Network Rollout", desc: "AMD, LKO, JAI, IXE, GAU, TRV onboarded sequentially with localized intents." },
  { phase: "Phase 4", weeks: "Quarter 2", title: "Continuous Optimisation", desc: "Topic mining, intent expansion, multilingual A/B and seasonal load planning." },
];

export const Impact = () => {
  return (
    <section id="impact" className="py-24">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">05 — Roadmap</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            From kickoff to <span className="text-gradient-gold">network-wide</span> in 20 weeks.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          <div className="space-y-10">
            {phases.map((p, i) => (
              <div key={p.phase} className={`relative flex md:items-center gap-6 ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 h-3 w-3 rounded-full bg-accent ring-4 ring-background z-10 mt-2 md:mt-0" />
                <div className="md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <div className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-smooth">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-accent">{p.phase}</span>
                      <span className="text-[10px] font-mono text-muted-foreground">{p.weeks}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
          <h3 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Ready to brief the <span className="text-gradient-primary">Adani team</span>?
          </h3>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            We'll walk through commercials, security architecture and a 90-day pilot plan tailored to your top 3 airports.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold h-12 px-8">
              <a href="mailto:rfp@skyline.ai">
                Request RFP Briefing <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-8 border-border">
              <a href="#demo">Replay the Demo</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
