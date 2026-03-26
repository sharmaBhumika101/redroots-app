import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/authContext";
import { I18nProvider } from "@/lib/i18n";
import { AnimatePresence } from "framer-motion";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tracker from "./pages/Tracker";
import Chat from "./pages/Chat";
import Community from "./pages/Community";
import Reminders from "./pages/Reminders";
import Privacy from "./pages/Privacy";
import WellnessTips from "./pages/WellnessTips";
import DoctorReport from "./pages/DoctorReport";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import AppNavbar from "./components/AppNavbar";
import Footer from "./components/Footer";
import FloatingElements from "./components/FloatingElements";

const queryClient = new QueryClient();

const ProtectedLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      <FloatingElements />
      <AppNavbar />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/community" element={<Community />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/tips" element={<WellnessTips />} />
            <Route path="/report" element={<DoctorReport />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
};

const AppRoutes = () => {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route path="/" element={isLoggedIn ? <ProtectedLayout /> : <Landing />} />
      <Route path="/login" element={<Login />} />
      {isLoggedIn ? (
        <Route path="/*" element={<ProtectedLayout />} />
      ) : (
        <Route path="*" element={<Landing />} />
      )}
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <I18nProvider>
        <AuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </I18nProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
