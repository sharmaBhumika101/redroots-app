import { useState } from "react";
import { REMINDERS } from "@/lib/demoData";
import { Bell, Calendar, Pill, Stethoscope, Droplets, Plus } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const iconMap: Record<string, React.ReactNode> = {
  period: <Calendar size={18} className="text-primary" />,
  medication: <Pill size={18} className="text-sage" />,
  appointment: <Stethoscope size={18} className="text-accent" />,
  wellness: <Droplets size={18} className="text-mint" />,
};

const Reminders = () => {
  const [reminders, setReminders] = useState(REMINDERS);

  const toggle = (id: number) => {
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-gradient flex items-center gap-2">
              <Bell size={22} /> Reminders
            </h1>
            <p className="text-sm text-muted-foreground">Stay on track with gentle nudges</p>
          </div>
          <button className="p-2.5 rounded-xl bg-primary text-primary-foreground transition-transform hover:opacity-90">
            <Plus size={18} />
          </button>
        </div>

        <div className="space-y-3">
          {reminders.map((r) => (
            <div
              key={r.id}
              className={`glass-card rounded-2xl p-4 flex items-center gap-4 transition-all ${!r.active ? "opacity-50" : ""}`}
            >
              <div className="p-2.5 rounded-xl bg-muted">{iconMap[r.type]}</div>
              <div className="flex-1">
                <p className="text-sm font-medium">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.time}</p>
              </div>
              <button
                onClick={() => toggle(r.id)}
                className={`w-11 h-6 rounded-full transition-colors duration-200 relative ${r.active ? "bg-primary" : "bg-muted"}`}
              >
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${r.active ? "left-[22px]" : "left-0.5"}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Reminders;
