import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VoiceDemo } from "./VoiceDemo";
import { ChatDemo } from "./ChatDemo";
import { AnalyticsDemo } from "./AnalyticsDemo";
import { TicketsDemo } from "./TicketsDemo";

export const DemoSection = () => {
  return (
    <section id="demo" className="py-24 relative">
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" />
      <div className="container">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">03 — Live Demo</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            See it run on a <span className="text-gradient-gold">simulated peak hour</span>.
          </h2>
          <p className="text-muted-foreground text-lg">
            Switch between modules to explore exactly how Skyline AI would operate across the seven Adani airports.
          </p>
        </div>

        <Tabs defaultValue="voice" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full md:w-fit bg-secondary/60 border border-border p-1 h-auto mb-8">
            <TabsTrigger value="voice" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground py-2.5">
              Voice Agent
            </TabsTrigger>
            <TabsTrigger value="chat" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground py-2.5">
              Chat Assistant
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground py-2.5">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="tickets" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:text-primary-foreground py-2.5">
              Tickets
            </TabsTrigger>
          </TabsList>

          <TabsContent value="voice"><VoiceDemo /></TabsContent>
          <TabsContent value="chat"><ChatDemo /></TabsContent>
          <TabsContent value="analytics"><AnalyticsDemo /></TabsContent>
          <TabsContent value="tickets"><TicketsDemo /></TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
