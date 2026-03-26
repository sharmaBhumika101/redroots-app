import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/red-roots-logo.png";

const Footer = () => (
  <footer className="border-t border-border/40 bg-background/80 backdrop-blur-sm mt-8">
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Red Roots" className="h-10 w-10 object-contain" />
            <h3 className="font-serif font-bold text-foreground">Red Roots</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your trusted menstrual health companion. Track, understand, and nurture your cycle with care.
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
          <div className="flex flex-col gap-1">
            <Link to="/dashboard" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
            <Link to="/tracker" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Tracker</Link>
            <Link to="/chat" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Saheli AI</Link>
            <Link to="/community" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Community</Link>
          </div>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground">Support</h4>
          <div className="flex flex-col gap-1">
            <Link to="/tips" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Wellness Tips</Link>
            <Link to="/report" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Doctor Report</Link>
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
            <Link to="/settings" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Settings</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/40 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          Made with <Heart size={12} className="text-primary fill-primary" /> by Byte and Bloom (Bhumika &amp; Anushka)
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Red Roots. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
