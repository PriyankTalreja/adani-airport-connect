export const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
        <div>© 2026 Skyline AI · Confidential — prepared for Adani Airport Holdings Ltd.</div>
        <div className="flex gap-6">
          <span>v1.0 · RFP Response</span>
          <span>Mumbai · Bengaluru</span>
        </div>
      </div>
    </footer>
  );
};
