import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-airport.jpg";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt="Adani airport terminal at twilight with AI network overlay"
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="absolute inset-0 grid-pattern opacity-40" />
      </div>

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-mono uppercase tracking-wider mb-8">
            <Sparkles className="h-3.5 w-3.5" />
            Response to Adani Airports RFP — 2026
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
            The AI Contact Center<br />
            <span className="text-gradient-gold">that never sleeps,</span><br />
            <span className="text-gradient-primary">in 12 Indian languages.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Skyline AI handles flight queries, baggage tickets, lounge bookings and grievances across
            <span className="text-foreground font-medium"> Mumbai, Ahmedabad, Lucknow, Mangaluru, Jaipur, Guwahati & Thiruvananthapuram</span> — voice and chat, 24×7, with sub-300ms latency.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 font-semibold text-base h-12 px-8">
              <a href="#demo">
                Launch Live Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-8 border-border/60 hover:bg-secondary/50">
              <a href="#capabilities">Explore Capabilities</a>
            </Button>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/50 rounded-2xl overflow-hidden glass-card">
            {[
              { v: "82%", l: "Calls Auto-resolved" },
              { v: "<300ms", l: "Voice Latency" },
              { v: "12+", l: "Languages" },
              { v: "₹4.2Cr", l: "Annual Savings*" },
            ].map((s) => (
              <div key={s.l} className="bg-card/80 px-6 py-6">
                <div className="font-display text-3xl font-bold text-gradient-gold">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1 font-mono uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground/60 mt-3 font-mono">*Projected for 7-airport rollout, year 1</p>
        </div>
      </div>
    </section>
  );
};
