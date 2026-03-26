import { CYCLE_DATA, PHASE_INFO, ALERTS, MOOD_TREND_DATA, CYCLE_HISTORY, FLOW_DATA, SYMPTOM_LOGS } from "@/lib/demoData";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Activity, TrendingUp, Brain, Calendar } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import CycleTimeline from "@/components/CycleTimeline";
import PageTransition from "@/components/PageTransition";
import mascot from "@/assets/mascot.png";

const phaseInfo = PHASE_INFO[CYCLE_DATA.currentPhase];
const daysUntilPeriod = Math.ceil((CYCLE_DATA.nextPeriod.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

const Dashboard = () => {
  const { t } = useI18n();

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <img src={mascot} alt="" className="h-12 w-12" />
          <div>
            <h1 className="font-serif text-2xl font-bold text-gradient">{t("dash.greeting")}</h1>
            <p className="text-sm text-muted-foreground">{t("dash.overview")}</p>
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-2">
          {ALERTS.map((a) => (
            <div
              key={a.id}
              className={`glass-card rounded-xl px-4 py-3 flex items-center gap-3 text-sm ${
                a.type === "warning" ? "border-l-3 border-l-primary" : a.type === "success" ? "border-l-3 border-l-sage" : "border-l-3 border-l-accent"
              }`}
            >
              <span className="text-base">{a.icon}</span>
              <span>{a.text}</span>
            </div>
          ))}
        </div>

        {/* Phase + Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-6 md:col-span-1 text-center space-y-2">
            <span className="text-3xl">{phaseInfo.emoji}</span>
            <h2 className="font-serif text-lg font-bold">{phaseInfo.label} {t("dash.phase")}</h2>
            <p className="text-sm text-muted-foreground">{phaseInfo.description}</p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-medium">
              <Calendar size={13} /> {daysUntilPeriod} {t("dash.daysUntil")}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Activity size={15} className="text-sage" /> {t("dash.cycleTrend")}
            </div>
            <ResponsiveContainer width="100%" height={110}>
              <BarChart data={CYCLE_HISTORY}>
                <Bar dataKey="length" fill="hsl(140, 25%, 68%)" radius={[6, 6, 0, 0]} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-muted-foreground">Avg: 27.7 days • Regular</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Brain size={15} className="text-accent" /> {t("dash.moodTrends")}
            </div>
            <ResponsiveContainer width="100%" height={110}>
              <LineChart data={MOOD_TREND_DATA}>
                <Line type="monotone" dataKey="score" stroke="hsl(345, 20%, 72%)" strokeWidth={2} dot={{ fill: "hsl(345, 20%, 72%)", r: 3 }} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-xs text-muted-foreground">Pattern: dips mid-week in luteal</p>
          </div>
        </div>

        {/* Timeline */}
        <CycleTimeline />

        {/* Flow + Symptoms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <TrendingUp size={15} className="text-primary" /> {t("dash.flowPattern")}
            </div>
            <ResponsiveContainer width="100%" height={110}>
              <AreaChart data={FLOW_DATA}>
                <defs>
                  <linearGradient id="flowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(350, 30%, 75%)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(350, 30%, 75%)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="level" stroke="hsl(350, 30%, 75%)" fill="url(#flowGrad)" strokeWidth={2} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(d) => `Day ${d}`} />
                <Tooltip />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h3 className="text-sm font-semibold">{t("dash.recentSymptoms")}</h3>
            {SYMPTOM_LOGS.map((log, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="text-xs text-muted-foreground w-14">{log.date}</span>
                <div className="flex gap-1.5 flex-wrap">
                  {log.symptoms.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full bg-secondary text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-mint/40 px-3 py-1 font-medium">
                {t("dash.aiConfidence")}: {CYCLE_DATA.predictionConfidence}%
              </span>
              {t("dash.detected")}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Dashboard;
