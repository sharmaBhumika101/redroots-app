import { useNavigate } from "react-router-dom";
import { Shield, MessageCircle, Calendar, TrendingUp, Heart } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/red-roots-logo.png";
import pandaMascot from "@/assets/panda-mascot.png";

const features = [
  { icon: Calendar, title: "Smart Tracking", desc: "AI-powered cycle predictions" },
  { icon: TrendingUp, title: "Health Insights", desc: "Personalized wellness tips" },
  { icon: Heart, title: "Emotional Support", desc: "Compassionate AI companion" },
  { icon: Shield, title: "Privacy First", desc: "Your data stays yours" },
];

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Nav */}
      <header className="w-full flex items-center justify-between px-6 md:px-12 py-4 border-b border-border/40">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="Red Roots" className="h-8 w-8" />
          <span className="font-serif font-bold text-foreground text-lg tracking-wide">Red Roots</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="rounded-full border border-border px-5 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate("/login?demo=true")}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Try Demo
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6 md:px-12 py-16 md:py-0">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6 text-center md:text-left order-2 md:order-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-muted-foreground">
              Menstrual Health Companion
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-foreground leading-[1.1]">
              Understand your
              <br />
              <span className="text-gradient">cycle, naturally</span>
            </h1>

            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Red Roots tracks your periods, moods, and symptoms to deliver
              personalized insights — gently, privately, and on your terms.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center md:justify-start">
              <button
                onClick={() => navigate("/login?demo=true")}
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Enter live demo
                <span className="ml-1">→</span>
              </button>
              <button
                onClick={() => navigate("/login")}
                className="inline-flex items-center gap-2 rounded-full bg-secondary text-foreground px-7 py-3 text-sm font-medium hover:bg-secondary/80 transition-colors"
              >
                <MessageCircle size={15} />
                Get started free
              </button>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center order-1 md:order-2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={pandaMascot}
              alt="Red Roots panda mascot"
              className="w-44 sm:w-52 md:w-60 animate-float drop-shadow-lg"
            />
          </motion.div>
        </div>
      </main>

      {/* Features strip */}
      <motion.section
        className="border-t border-border/40 py-10 px-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center space-y-2">
              <div className="inline-flex p-2.5 rounded-xl bg-secondary">
                <Icon size={18} className="text-accent" />
              </div>
              <h3 className="font-serif text-sm font-semibold">{title}</h3>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6 px-6 text-center">
        <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
          Made with <Heart size={12} className="text-primary fill-primary" /> by Red Roots Team
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          © {new Date().getFullYear()} Red Roots. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Landing;
