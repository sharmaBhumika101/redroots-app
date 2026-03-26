import { useRef } from "react";
import { CYCLE_DATA, PHASE_INFO, MOOD_LOGS, SYMPTOM_LOGS, CYCLE_HISTORY } from "@/lib/demoData";
import { useI18n } from "@/lib/i18n";
import { Download, FileText, Stethoscope } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import mascot from "@/assets/mascot.png";

const DoctorReport = () => {
  const { t, lang } = useI18n();
  const reportRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>SheCare - Doctor Report</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Inter', sans-serif; padding: 40px; color: #4A2E39; }
          .header { text-align: center; border-bottom: 2px solid #D8A7B1; padding-bottom: 20px; margin-bottom: 24px; }
          .header h1 { font-size: 24px; color: #B5838D; }
          .header p { font-size: 12px; color: #888; margin-top: 4px; }
          .meta { display: flex; justify-content: space-between; margin-bottom: 24px; font-size: 13px; }
          .section { margin-bottom: 20px; }
          .section h2 { font-size: 15px; color: #B5838D; border-bottom: 1px solid #f0d4de; padding-bottom: 6px; margin-bottom: 10px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          .item { background: #FFF8F6; border-radius: 8px; padding: 10px; font-size: 13px; }
          .item strong { display: block; font-size: 11px; color: #888; text-transform: uppercase; margin-bottom: 2px; }
          .badge { display: inline-block; background: #F7EDE2; border-radius: 12px; padding: 3px 10px; margin: 2px; font-size: 12px; }
          .mood-row { display: flex; align-items: center; gap: 12px; padding: 6px 0; font-size: 13px; border-bottom: 1px solid #f8f0f3; }
          .symptom-row { padding: 6px 0; font-size: 13px; border-bottom: 1px solid #f8f0f3; }
          .footer { text-align: center; margin-top: 30px; padding-top: 16px; border-top: 1px solid #eee; font-size: 11px; color: #aaa; }
          .insight-box { background: #f0faf4; border-radius: 8px; padding: 12px; font-size: 13px; margin-top: 8px; border-left: 3px solid #A8D5BA; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>SheCare Health Report</h1>
          <p>${lang === "hi" ? "स्वतः निर्मित स्वास्थ्य सारांश" : "Auto-Generated Menstrual Health Summary"}</p>
        </div>
        <div class="meta">
          <div><strong>${t("report.patient")}:</strong> Priya (demo@shecare.app)</div>
          <div><strong>${t("report.generated")}:</strong> ${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
        </div>
        <div class="section">
          <h2>${t("report.cycleInfo")}</h2>
          <div class="grid">
            <div class="item"><strong>Last Period</strong>${CYCLE_DATA.lastPeriod.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
            <div class="item"><strong>Cycle Length</strong>${CYCLE_DATA.cycleLength} days</div>
            <div class="item"><strong>Period Length</strong>${CYCLE_DATA.periodLength} days</div>
            <div class="item"><strong>Current Phase</strong>${PHASE_INFO[CYCLE_DATA.currentPhase].emoji} ${PHASE_INFO[CYCLE_DATA.currentPhase].label}</div>
            <div class="item"><strong>Next Period</strong>${CYCLE_DATA.nextPeriod.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
            <div class="item"><strong>Prediction Confidence</strong>${CYCLE_DATA.predictionConfidence}%</div>
          </div>
        </div>
        <div class="section">
          <h2>Cycle History</h2>
          <div style="display:flex;gap:8px;">
            ${CYCLE_HISTORY.map((c) => `<div class="item" style="flex:1;text-align:center;"><strong>${c.month}</strong>${c.length} days</div>`).join("")}
          </div>
        </div>
        <div class="section">
          <h2>${t("report.moodPattern")}</h2>
          ${MOOD_LOGS.map((m) => `<div class="mood-row"><span style="width:60px;color:#888;">${m.date}</span><span style="font-size:18px;">${m.mood}</span><span>${m.label}</span></div>`).join("")}
        </div>
        <div class="section">
          <h2>${t("report.symptoms")}</h2>
          ${SYMPTOM_LOGS.map((s) => `<div class="symptom-row"><span style="color:#888;margin-right:12px;">${s.date}</span>${s.symptoms.map((sym) => `<span class="badge">${sym}</span>`).join("")}</div>`).join("")}
        </div>
        <div class="section">
          <h2>${t("report.aiInsights")}</h2>
          <div class="insight-box">
            <p>• Cycle regularity: <strong>Excellent</strong> (consistent ~28 day cycles)</p>
            <p>• PMS pattern detected: fatigue + mood swings in luteal phase</p>
            <p>• Recommendation: Increase magnesium-rich foods before expected period</p>
            <p>• No concerning irregularities found in the last 3 cycles</p>
          </div>
        </div>
        <div class="footer">
          <p>Generated by SheCare AI • For informational purposes only</p>
          <p>Please consult a qualified healthcare provider for medical advice</p>
        </div>
        <script>window.onload = () => { window.print(); }</script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <img src={mascot} alt="" className="h-12 w-12" />
          <div>
            <h1 className="font-serif text-2xl font-bold text-gradient">{t("report.title")}</h1>
            <p className="text-sm text-muted-foreground">{t("report.subtitle")}</p>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all"
        >
          <Download size={18} />
          {t("report.download")}
        </button>

        <div ref={reportRef} className="glass-card rounded-2xl p-6 space-y-6">
          <div className="text-center border-b border-border pb-4">
            <h2 className="font-serif text-xl font-bold text-gradient">SheCare Health Report</h2>
            <p className="text-xs text-muted-foreground mt-1">Auto-Generated Menstrual Health Summary</p>
          </div>

          <div className="flex flex-wrap justify-between text-sm">
            <p><span className="text-muted-foreground">{t("report.patient")}:</span> <strong>Priya</strong></p>
            <p><span className="text-muted-foreground">{t("report.generated")}:</span> <strong>{new Date().toLocaleDateString()}</strong></p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-semibold text-sm mb-3">
              <Stethoscope size={16} className="text-accent" /> {t("report.cycleInfo")}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { label: "Last Period", value: CYCLE_DATA.lastPeriod.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) },
                { label: "Cycle Length", value: `${CYCLE_DATA.cycleLength} days` },
                { label: "Period Length", value: `${CYCLE_DATA.periodLength} days` },
                { label: "Current Phase", value: `${PHASE_INFO[CYCLE_DATA.currentPhase].emoji} ${PHASE_INFO[CYCLE_DATA.currentPhase].label}` },
                { label: "Next Period", value: CYCLE_DATA.nextPeriod.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) },
                { label: "AI Confidence", value: `${CYCLE_DATA.predictionConfidence}%` },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-muted/50 p-3">
                  <p className="text-[10px] uppercase text-muted-foreground font-semibold">{item.label}</p>
                  <p className="text-sm font-medium mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-semibold text-sm mb-3">
              {t("report.moodPattern")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {MOOD_LOGS.map((m, i) => (
                <div key={i} className="flex items-center gap-1.5 rounded-full bg-muted/50 px-3 py-1.5 text-xs">
                  <span className="text-muted-foreground">{m.date}</span>
                  <span className="text-base">{m.mood}</span>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-semibold text-sm mb-3">
              {t("report.symptoms")}
            </h3>
            {SYMPTOM_LOGS.map((s, i) => (
              <div key={i} className="flex items-center gap-3 text-sm py-1.5 border-b border-border/50 last:border-0">
                <span className="text-xs text-muted-foreground w-14">{s.date}</span>
                <div className="flex gap-1.5 flex-wrap">
                  {s.symptoms.map((sym) => (
                    <span key={sym} className="px-2.5 py-1 rounded-full bg-secondary text-xs font-medium">{sym}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-semibold text-sm mb-3">
              <FileText size={16} className="text-sage" /> {t("report.aiInsights")}
            </h3>
            <div className="rounded-xl bg-mint/20 p-4 space-y-1.5 text-sm border-l-3 border-l-sage">
              <p>• Cycle regularity: <strong>Excellent</strong> (consistent ~28 day cycles)</p>
              <p>• PMS pattern detected: fatigue + mood swings in luteal phase</p>
              <p>• Recommendation: Increase magnesium-rich foods before expected period</p>
              <p>• No concerning irregularities found in the last 3 cycles</p>
            </div>
          </div>

          <p className="text-center text-[11px] text-muted-foreground pt-2 border-t border-border">
            Generated by SheCare AI • For informational purposes only • Please consult a qualified healthcare provider
          </p>
        </div>
      </div>
    </PageTransition>
  );
};

export default DoctorReport;
