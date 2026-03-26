import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/authContext";
import { useI18n, LANGUAGE_LABELS, Language } from "@/lib/i18n";
import logo from "@/assets/red-roots-logo.png";
import { LayoutDashboard, CalendarDays, MessageCircleHeart, Users, Bell, Shield, LogOut, Salad, FileHeart, Settings, ChevronDown } from "lucide-react";

const AppNavbar = () => {
  const { pathname } = useLocation();
  const { logout, userName } = useAuth();
  const { t, lang, setLang } = useI18n();
  const [langOpen, setLangOpen] = useState(false);

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
    { to: "/tracker", icon: CalendarDays, label: t("nav.tracker") },
    { to: "/chat", icon: MessageCircleHeart, label: t("nav.chat") },
    { to: "/tips", icon: Salad, label: t("nav.tips") },
    { to: "/report", icon: FileHeart, label: t("nav.report") },
    { to: "/community", icon: Users, label: t("nav.community") },
    { to: "/reminders", icon: Bell, label: t("nav.reminders") },
    { to: "/privacy", icon: Shield, label: t("nav.privacy") },
    { to: "/settings", icon: Settings, label: t("nav.settings") },
  ];

  const languages: Language[] = ["en", "hi", "ta", "te", "pa"];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="flex items-center gap-2">
          <img src={logo} alt="Red Roots" className="h-8 w-8" />
          <span className="font-serif text-lg font-bold text-gradient">Red Roots</span>
        </Link>

        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === to
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Language dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-muted text-xs font-medium hover:bg-secondary transition-colors"
            >
              {LANGUAGE_LABELS[lang]}
              <ChevronDown size={12} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 bg-background border border-border rounded-lg shadow-lg py-1 z-50 min-w-[100px]">
                {languages.map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setLangOpen(false); }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-muted transition-colors ${
                      lang === l ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {LANGUAGE_LABELS[l]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <span className="text-sm text-muted-foreground hidden sm:block">{userName}</span>
          <button
            onClick={logout}
            className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="lg:hidden flex items-center justify-around px-2 py-2 border-t border-border/30 overflow-x-auto">
        {navItems.slice(0, 6).map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] transition-all shrink-0 ${
              pathname === to ? "text-foreground bg-secondary" : "text-muted-foreground"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default AppNavbar;
