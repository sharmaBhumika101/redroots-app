import { CYCLE_DATA, PHASE_INFO, CyclePhase } from "@/lib/demoData";
import { useI18n } from "@/lib/i18n";

interface PhaseBlock {
  phase: CyclePhase;
  startDay: number;
  endDay: number;
  month: string;
  monthIdx: number;
  year: number;
}

function generateTimeline(): PhaseBlock[] {
  const blocks: PhaseBlock[] = [];
  const startDate = new Date(CYCLE_DATA.lastPeriod);
  const cycleLen = CYCLE_DATA.cycleLength;
  const periodLen = CYCLE_DATA.periodLength;
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + 4);

  let currentStart = new Date(startDate);

  for (let cycle = 0; cycle < 4; cycle++) {
    const phases: { phase: CyclePhase; offset: number; length: number }[] = [
      { phase: "menstrual", offset: 0, length: periodLen },
      { phase: "follicular", offset: periodLen, length: cycleLen - 14 - periodLen },
      { phase: "ovulation", offset: cycleLen - 14, length: 3 },
      { phase: "luteal", offset: cycleLen - 11, length: 11 },
    ];

    for (const p of phases) {
      const pStart = new Date(currentStart);
      pStart.setDate(pStart.getDate() + p.offset);
      const pEnd = new Date(pStart);
      pEnd.setDate(pEnd.getDate() + p.length - 1);

      if (pStart > endDate) break;

      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      blocks.push({
        phase: p.phase,
        startDay: pStart.getDate(),
        endDay: pEnd.getDate(),
        month: months[pStart.getMonth()],
        monthIdx: pStart.getMonth(),
        year: pStart.getFullYear(),
      });
    }

    currentStart = new Date(currentStart);
    currentStart.setDate(currentStart.getDate() + cycleLen);
  }

  return blocks;
}

const phaseColors: Record<CyclePhase, string> = {
  menstrual: "bg-primary/50",
  follicular: "bg-mint/60",
  ovulation: "bg-sage/50",
  luteal: "bg-cream",
};

const CycleTimeline = () => {
  const { t } = useI18n();
  const blocks = generateTimeline();

  // Group by month
  const months = blocks.reduce<Record<string, PhaseBlock[]>>((acc, b) => {
    const key = `${b.month} ${b.year}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(b);
    return acc;
  }, {});

  return (
    <div className="glass-card rounded-2xl p-5 space-y-4">
      <h3 className="font-serif text-sm font-semibold">3-Month Prediction Timeline</h3>

      <div className="space-y-3">
        {Object.entries(months).map(([monthLabel, phases]) => (
          <div key={monthLabel}>
            <p className="text-xs font-medium text-muted-foreground mb-1.5">{monthLabel}</p>
            <div className="flex gap-1 rounded-xl overflow-hidden h-8">
              {phases.map((p, i) => {
                const span = p.endDay - p.startDay + 1;
                return (
                  <div
                    key={i}
                    className={`${phaseColors[p.phase]} flex items-center justify-center text-[10px] font-medium transition-all hover:opacity-80`}
                    style={{ flex: span }}
                    title={`${PHASE_INFO[p.phase].label}: ${p.month} ${p.startDay}–${p.endDay}`}
                  >
                    {span > 3 && (
                      <span className="truncate px-1">
                        {PHASE_INFO[p.phase].emoji} {span > 5 ? PHASE_INFO[p.phase].label : ""}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 pt-1">
        {(Object.keys(PHASE_INFO) as CyclePhase[]).map((phase) => (
          <span key={phase} className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full ${phaseColors[phase]}`}>
            {PHASE_INFO[phase].emoji} {PHASE_INFO[phase].label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CycleTimeline;
