import { useState, useEffect } from "react";
import { useAuth } from "@/lib/authContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import logo from "@/assets/red-roots-logo.png";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loginDemo, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("demo") === "true") {
      loginDemo();
    }
  }, [searchParams, loginDemo]);

  useEffect(() => {
    if (isLoggedIn) navigate("/dashboard");
  }, [isLoggedIn, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-48 h-20 bg-white/30 rounded-full blur-2xl" />
      <div className="absolute top-32 right-20 w-64 h-16 bg-white/25 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-56 h-14 bg-white/20 rounded-full blur-2xl" />

      <div className="absolute top-20 left-[15%] text-3xl animate-float opacity-40">🌸</div>
      <div className="absolute top-40 right-[20%] text-2xl animate-float-delayed opacity-30">💖</div>
      <div className="absolute bottom-32 right-[30%] text-2xl animate-float opacity-35">✨</div>

      <div
        className="glass-card rounded-3xl p-8 sm:p-10 w-full max-w-md relative z-10 soft-glow"
        style={{ animation: "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both" }}
      >
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Red Roots" className="h-20 w-20 animate-float" />
        </div>

        <h1 className="font-serif text-3xl font-bold text-center text-gradient mb-1">Red Roots</h1>
        <p className="text-center text-muted-foreground text-sm mb-8">Your safe space for menstrual wellness 🌿</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
            />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-ring text-sm transition-shadow"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-2xl gradient-pink-mint font-semibold text-primary-foreground flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg active:scale-[0.97]"
          >
            Login <ArrowRight size={16} />
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <button
          onClick={loginDemo}
          className="w-full py-3 rounded-2xl bg-accent border border-sage/30 font-semibold text-accent-foreground flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-md active:scale-[0.97] animate-glow-pulse"
        >
          <Sparkles size={16} /> Explore Demo
        </button>
        <p className="text-center text-xs text-muted-foreground mt-2">
          No signup needed — experience Red Roots instantly
        </p>
      </div>
    </div>
  );
};

export default Login;
