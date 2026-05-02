import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Msg = { role: "user" | "bot"; text: string };

const seedReplies: Record<string, string> = {
  default: "I can help with flight status, gate info, baggage rules, lounges, DigiYatra, lost & found and more. What would you like to know?",
  flight: "Flight AI-505 (Mumbai → Delhi) is currently **On Time**, departing 18:20 from Gate A14. Boarding opens 17:40. Want me to set a reminder?",
  baggage: "For domestic Economy: 15 kg check-in + 7 kg cabin. Excess at ₹600/kg. Fragile items must be tagged at counter B7. Need a lost-baggage ticket?",
  lounge: "Adani Lounge (T2, Level 4) has 22 seats free right now. Entry: ₹1,800 / 90 mins. Shall I reserve a slot?",
  digi: "DigiYatra is live at all 7 Adani airports. Just enable it in the DigiYatra app and use the dedicated entry at T2. Want the QR walkthrough?",
};

const pick = (text: string) => {
  const t = text.toLowerCase();
  if (t.includes("flight") || t.includes("status")) return seedReplies.flight;
  if (t.includes("baggage") || t.includes("luggage")) return seedReplies.baggage;
  if (t.includes("lounge")) return seedReplies.lounge;
  if (t.includes("digi")) return seedReplies.digi;
  return seedReplies.default;
};

const suggestions = [
  "Status of flight AI-505",
  "Baggage allowance",
  "Lounge availability T2",
  "How to use DigiYatra",
];

export const ChatDemo = () => {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Welcome to Mumbai T2 ✈️ I'm Skyline AI. How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    const reply = pick(text);
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "bot", text: reply }]), 600);
  };

  return (
    <div className="glass-card rounded-2xl flex flex-col h-[560px] max-w-2xl mx-auto">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <div className="font-display font-semibold text-sm">Skyline AI · Passenger Chat</div>
            <div className="text-[10px] font-mono text-success flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online · avg reply 0.8s
            </div>
          </div>
        </div>
        <div className="text-[10px] font-mono text-muted-foreground">WhatsApp · Web · Kiosk</div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""} animate-fade-up`}>
            <div className={`h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0 ${
              m.role === "user" ? "bg-secondary border border-border" : "bg-gradient-to-br from-primary to-accent"
            }`}>
              {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-primary-foreground" />}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
              m.role === "user"
                ? "bg-primary/15 border border-primary/30"
                : "bg-secondary/80 border border-border"
            }`}
              dangerouslySetInnerHTML={{ __html: m.text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }}
            />
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="px-5 pb-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="text-[11px] font-mono px-2.5 py-1 rounded-md border border-border bg-secondary/40 hover:bg-secondary hover:border-primary/40 transition-smooth"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => { e.preventDefault(); send(input); }}
        className="px-5 py-4 border-t border-border flex gap-2"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a flight, baggage, lounge…"
          className="bg-secondary/60 border-border"
        />
        <Button type="submit" size="icon" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
};
