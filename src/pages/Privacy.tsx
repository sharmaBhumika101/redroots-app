import { useState } from "react";
import { Shield, Lock, Eye, EyeOff } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const Privacy = () => {
  const [anonymous, setAnonymous] = useState(false);

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
        <div>
          <h1 className="font-serif text-2xl font-bold text-gradient flex items-center gap-2">
            <Shield size={22} /> Privacy & Security
          </h1>
          <p className="text-sm text-muted-foreground">Your data is सुरक्षित and private</p>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-secondary">
              <Lock size={18} className="text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">End-to-End Encryption</h3>
              <p className="text-xs text-muted-foreground mt-1">All your health data is encrypted and stored securely. Only you can access it.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-secondary">
              <Shield size={18} className="text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">No Data Sharing</h3>
              <p className="text-xs text-muted-foreground mt-1">We never sell or share your personal health information with third parties.</p>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {anonymous ? <EyeOff size={18} className="text-accent" /> : <Eye size={18} className="text-muted-foreground" />}
              <div>
                <p className="text-sm font-medium">Anonymous Mode</p>
                <p className="text-xs text-muted-foreground">Hide your identity in community posts</p>
              </div>
            </div>
            <button
              onClick={() => setAnonymous(!anonymous)}
              className={`w-11 h-6 rounded-full transition-colors duration-200 relative ${anonymous ? "bg-primary" : "bg-muted"}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${anonymous ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 text-center">
          <p className="text-sm text-muted-foreground">
            Your data never leaves your device in anonymous mode.
            <br />
            SheCare is built with privacy-first architecture.
          </p>
        </div>
      </div>
    </PageTransition>
  );
};

export default Privacy;
