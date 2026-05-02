import { useState, useEffect } from "react";
import { Mic, Phone, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";

const transcript = [
  { who: "passenger", text: "Hello, my flight 6E-2134 to Bengaluru — is it on time?", lang: "EN" },
  { who: "agent", text: "Namaste! Flight 6E-2134 to Bengaluru is on time, departing at 14:35 from Gate B12. Boarding starts at 13:55. Anything else I can help with?" },
  { who: "passenger", text: "Haan, mera baggage allowance kya hai?", lang: "HI" },
  { who: "agent", text: "Aapke ticket ke saath 15 kg check-in aur 7 kg cabin baggage shamil hai. Excess baggage ₹600 per kg hai. Kya main aapke liye extra add karu?" },
  { who: "passenger", text: "Nahi, thank you!" },
  { who: "agent", text: "Khushi se! Have a pleasant flight. ✈️" },
];

export const VoiceDemo = () => {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (step >= transcript.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), 2200);
    return () => clearTimeout(t);
  }, [active, step]);

  const start = () => {
    setStep(0);
    setActive(true);
  };
  const stop = () => {
    setActive(false);
    setStep(0);
  };

  const visible = transcript.slice(0, step);
  const speaking = active && step < transcript.length;
  const speaker = step < transcript.length ? transcript[step]?.who : null;

  return (
    <div className="grid lg:grid-cols-[380px_1fr] gap-6">
      {/* Call control */}
      <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[480px]">
        <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Inbound Call</div>
        <div className="font-display text-lg mb-8">+91 98XXX 12345 · Mumbai T2</div>

        <div className="relative mb-8">
          {speaking && speaker === "agent" && (
            <>
              <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
            </>
          )}
          <div className={`relative h-32 w-32 rounded-full flex items-center justify-center transition-smooth ${
            active ? "bg-gradient-to-br from-primary to-accent glow-primary" : "bg-secondary border border-border"
          }`}>
            <Mic className={`h-12 w-12 ${active ? "text-primary-foreground" : "text-muted-foreground"}`} />
          </div>
        </div>

        {/* Waveform */}
        <div className="flex items-end justify-center gap-1 h-12 mb-8">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className={`w-1 rounded-full ${speaking ? "bg-accent animate-wave" : "bg-border h-1"}`}
              style={{
                height: speaking ? `${20 + Math.sin(i) * 20 + 20}px` : undefined,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>

        {!active ? (
          <Button onClick={start} size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold w-full h-12">
            <Phone className="mr-2 h-4 w-4" /> Simulate Call
          </Button>
        ) : (
          <Button onClick={stop} size="lg" variant="destructive" className="w-full h-12">
            <PhoneOff className="mr-2 h-4 w-4" /> End Call
          </Button>
        )}

        <div className="mt-6 grid grid-cols-3 gap-2 w-full text-center">
          <div className="text-[10px] font-mono">
            <div className="text-success">●</div>
            <div className="text-muted-foreground mt-1">Connected</div>
          </div>
          <div className="text-[10px] font-mono">
            <div className="text-foreground">280ms</div>
            <div className="text-muted-foreground mt-1">Latency</div>
          </div>
          <div className="text-[10px] font-mono">
            <div className="text-accent">EN+HI</div>
            <div className="text-muted-foreground mt-1">Detected</div>
          </div>
        </div>
      </div>

      {/* Live transcript */}
      <div className="glass-card rounded-2xl p-6 min-h-[480px]">
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Live Transcript</div>
            <div className="font-display font-semibold mt-1">Voice Agent · Skyline-1</div>
          </div>
          <div className="text-[10px] font-mono text-success flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            {active ? "RECORDING" : "STANDBY"}
          </div>
        </div>

        <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2">
          {visible.length === 0 && (
            <div className="text-center py-20 text-muted-foreground text-sm">
              Press <span className="text-foreground font-medium">Simulate Call</span> to see a live English ↔ Hindi conversation.
            </div>
          )}
          {visible.map((m, i) => (
            <div key={i} className={`flex ${m.who === "passenger" ? "justify-start" : "justify-end"} animate-fade-up`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                m.who === "passenger"
                  ? "bg-secondary/80 border border-border"
                  : "bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30"
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    {m.who === "passenger" ? "Passenger" : "Skyline AI"}
                  </span>
                  {m.lang && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent/20 text-accent">{m.lang}</span>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
