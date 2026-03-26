import { useState } from "react";
import { Settings as SettingsIcon, Bell, Calendar, User } from "lucide-react";
import { useAuth } from "@/lib/authContext";
import { useI18n } from "@/lib/i18n";
import PageTransition from "@/components/PageTransition";

const Settings = () => {
  const { userName } = useAuth();
  const { t } = useI18n();
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [notifications, setNotifications] = useState({
    periodReminder: true,
    medicationReminder: true,
    wellnessTips: true,
    communityUpdates: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-gradient flex items-center gap-2">
            <SettingsIcon size={22} /> {t("settings.title")}
          </h1>
          <p className="text-sm text-muted-foreground">{t("settings.subtitle")}</p>
        </div>

        {/* Profile */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-serif text-base font-semibold flex items-center gap-2">
            <User size={16} className="text-accent" /> {t("settings.profile")}
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">{t("settings.name")}</label>
              <input
                value={userName}
                readOnly
                className="w-full mt-1 px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-sm"
              />
            </div>
          </div>
        </div>

        {/* Cycle Settings */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-serif text-base font-semibold flex items-center gap-2">
            <Calendar size={16} className="text-primary" /> {t("settings.cycleSettings")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">{t("settings.cycleLength")}</label>
              <div className="flex items-center gap-3 mt-1">
                <input
                  type="range"
                  min={21}
                  max={40}
                  value={cycleLength}
                  onChange={(e) => setCycleLength(Number(e.target.value))}
                  className="flex-1 accent-primary"
                />
                <span className="text-sm font-semibold w-16 text-center rounded-lg bg-secondary px-2 py-1">
                  {cycleLength} {t("settings.days")}
                </span>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">{t("settings.periodLength")}</label>
              <div className="flex items-center gap-3 mt-1">
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={periodLength}
                  onChange={(e) => setPeriodLength(Number(e.target.value))}
                  className="flex-1 accent-primary"
                />
                <span className="text-sm font-semibold w-16 text-center rounded-lg bg-secondary px-2 py-1">
                  {periodLength} {t("settings.days")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-serif text-base font-semibold flex items-center gap-2">
            <Bell size={16} className="text-sage" /> {t("settings.notifications")}
          </h2>
          <div className="space-y-3">
            {([
              { key: "periodReminder", label: t("settings.periodReminder") },
              { key: "medicationReminder", label: t("settings.medicationReminder") },
              { key: "wellnessTips", label: t("settings.wellnessTips") },
              { key: "communityUpdates", label: t("settings.communityUpdates") },
            ] as const).map(({ key, label }) => (
              <label key={key} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm">{label}</span>
                <button
                  type="button"
                  onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    notifications[key as keyof typeof notifications] ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      notifications[key as keyof typeof notifications] ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 rounded-2xl bg-primary text-primary-foreground font-semibold transition-all hover:opacity-90 active:scale-[0.98]"
        >
          {saved ? "✓ " + t("settings.saved") : t("settings.save")}
        </button>
      </div>
    </PageTransition>
  );
};

export default Settings;
