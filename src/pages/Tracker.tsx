import { useState } from "react";
import { CYCLE_DATA, PHASE_INFO, MOOD_LOGS, CyclePhase } from "@/lib/demoData";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const DAYS_IN_MONTH = 31;
const MONTH_START_DAY = 0;

function getPhaseForDay(day: number): CyclePhase | null {
  if (day >= 1 && day <= 4) return "menstrual";
  if (day >= 5 && day <= 12) return "follicular";
  if (day >= 13 && day <= 15) return "ovulation";
  if (day >= 16 && day <= 27) return "luteal";
  if (day >= 28 && day <= 31) return "menstrual";
  return null;
}

const phaseColors: Record<CyclePhase, string> = {
  menstrual: "bg-primary/40 border-primary/60",
  follicular: "bg-mint/50 border-mint/70",
  ovulation: "bg-sage/30 border-sage/50",
  luteal: "bg-cream border-cream",
};

const Tracker = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(20);
  const [showLog, setShowLog] = useState(false);
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const days = Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1);
  const blanks = Array.from({ length: MONTH_START_DAY }, (_, i) => i);

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-3xl space-y-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-gradient mb-1">Cycle Tracker</h1>
          <p className="text-sm text-muted-foreground">March 2026</p>
        </div>

        {/* Phase legend */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PHASE_INFO) as CyclePhase[]).map((phase) => (
            <span key={phase} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ${phaseColors[phase]} border`}>
              {PHASE_INFO[phase].emoji} {PHASE_INFO[phase].label}
            </span>
          ))}
        </div>

        {/* Calendar */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <button className="p-2 rounded-full hover:bg-muted transition-colors"><ChevronLeft size={18} /></button>
            <span className="font-serif font-semibold">March 2026</span>
            <button className="p-2 rounded-full hover:bg-muted transition-colors"><ChevronRight size={18} /></button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-muted-foreground py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {blanks.map((b) => <div key={`b-${b}`} />)}
            {days.map((day) => {
              const phase = getPhaseForDay(day);
              const isToday = day === 20;
              const isSelected = day === selectedDay;
              return (
                <button
                  key={day}
                  onClick={() => { setSelectedDay(day); setShowLog(true); }}
                  className={`aspect-square rounded-xl text-sm font-medium flex items-center justify-center transition-all duration-200 ${
                    phase ? phaseColors[phase] + " border" : "hover:bg-muted"
                  } ${isToday ? "ring-2 ring-sage ring-offset-1" : ""} ${isSelected ? "ring-2 ring-primary ring-offset-1" : ""}`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected day info */}
        {showLog && selectedDay && (
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-semibold">March {selectedDay}</h3>
              <button onClick={() => setShowLog(false)} className="text-xs text-muted-foreground hover:text-foreground transition-colors">Close</button>
            </div>
            {getPhaseForDay(selectedDay) && (
              <span className={`inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full ${phaseColors[getPhaseForDay(selectedDay)!]} border`}>
                {PHASE_INFO[getPhaseForDay(selectedDay)!].emoji} {PHASE_INFO[getPhaseForDay(selectedDay)!].label}
              </span>
            )}
            <div className="flex gap-2 flex-wrap">
              {["Happy", "Neutral", "Tired", "Sad"].map((m) => (
                <button key={m} className="px-3 py-1.5 rounded-full bg-muted text-xs hover:bg-primary/20 transition-colors">
                  {m}
                </button>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              {["Cramps", "Fatigue", "Bloating", "Cravings", "Headache"].map((s) => (
                <button key={s} className="px-3 py-1.5 rounded-full bg-secondary text-xs hover:bg-secondary/80 transition-colors">
                  {s}
                </button>
              ))}
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1.5">Flow level</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((l) => (
                  <button key={l} className="w-8 h-8 rounded-full bg-primary/20 hover:bg-primary/40 text-xs font-medium transition-colors">
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground transition-colors">
              <Plus size={14} /> Save log
            </button>
          </div>
        )}

        {/* Recent mood */}
        <div className="glass-card rounded-2xl p-5 space-y-3">
          <h3 className="font-serif font-semibold text-sm">Recent Mood</h3>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {MOOD_LOGS.map((m, i) => (
              <div key={i} className="flex flex-col items-center gap-1 min-w-[48px]">
                <span className="text-2xl">{m.mood}</span>
                <span className="text-xs text-muted-foreground">{m.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Tracker;
