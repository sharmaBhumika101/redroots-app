import { CYCLE_DATA, PHASE_INFO } from "@/lib/demoData";
import { PHASE_WELLNESS } from "@/lib/wellnessData";
import { useI18n } from "@/lib/i18n";
import { Apple, Dumbbell, Heart, ShieldAlert } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import mascot from "@/assets/mascot.png";

const categoryConfig = {
  diet: { icon: Apple, label: "tips.diet", color: "bg-sage/20 text-foreground" },
  exercise: { icon: Dumbbell, label: "tips.exercise", color: "bg-mint/30 text-foreground" },
  selfCare: { icon: Heart, label: "tips.selfCare", color: "bg-primary/20 text-foreground" },
  avoid: { icon: ShieldAlert, label: "tips.avoid", color: "bg-destructive/10 text-destructive" },
};

const WellnessTips = () => {
  const { t, lang } = useI18n();
  const phase = CYCLE_DATA.currentPhase;
  const phaseInfo = PHASE_INFO[phase];
  const tips = PHASE_WELLNESS[phase];

  const grouped = {
    diet: tips.filter((t) => t.category === "diet"),
    exercise: tips.filter((t) => t.category === "exercise"),
    selfCare: tips.filter((t) => t.category === "selfCare"),
    avoid: tips.filter((t) => t.category === "avoid"),
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <img src={mascot} alt="" className="h-12 w-12" />
          <div>
            <h1 className="font-serif text-2xl font-bold text-gradient">{t("tips.title")}</h1>
            <p className="text-sm text-muted-foreground">{t("tips.subtitle")}</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
          <span className="text-3xl">{phaseInfo.emoji}</span>
          <div>
            <h2 className="font-serif text-lg font-bold">
              {phaseInfo.label} {t("dash.phase")}
            </h2>
            <p className="text-sm text-muted-foreground">{phaseInfo.description}</p>
          </div>
        </div>

        {(Object.keys(grouped) as Array<keyof typeof grouped>).map((cat) => {
          const config = categoryConfig[cat];
          const Icon = config.icon;
          const items = grouped[cat];

          return (
            <div key={cat} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.color}`}>
                  <Icon size={14} />
                  {t(config.label)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {items.map((tip, i) => (
                  <div key={i} className="glass-card rounded-2xl p-4 space-y-1.5 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{tip.icon}</span>
                      <h3 className="font-semibold text-sm">{lang === "hi" ? tip.titleHi : tip.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {lang === "hi" ? tip.descriptionHi : tip.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </PageTransition>
  );
};

export default WellnessTips;
