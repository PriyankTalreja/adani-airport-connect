import { Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
              <Plane className="h-5 w-5 text-primary-foreground -rotate-45" />
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base">Skyline AI</div>
            <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">for Adani Airports</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#capabilities" className="hover:text-foreground transition-smooth">Capabilities</a>
          <a href="#demo" className="hover:text-foreground transition-smooth">Live Demo</a>
          <a href="#compliance" className="hover:text-foreground transition-smooth">Compliance</a>
          <a href="#impact" className="hover:text-foreground transition-smooth">Impact</a>
        </nav>

        <Button asChild size="sm" className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 font-medium">
          <a href="#demo">Open Demo</a>
        </Button>
      </div>
    </header>
  );
};
