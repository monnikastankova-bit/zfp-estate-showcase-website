import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LanguageProvider } from "./i18n/LanguageContext";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Projekty from "./pages/Projekty";
import ProjectDetail from "./pages/ProjectDetail";
import Mapa from "./pages/Mapa";
import EstateOrigin from "./pages/EstateOrigin";
import EstateElite from "./pages/EstateElite";
import EstateEliteVip from "./pages/EstateEliteVip";
import Kontakt from "./pages/Kontakt";
import NotFound from "./pages/NotFound";
import GDPR from "./pages/GDPR";
import Cookies from "./pages/Cookies";
import Podminky from "./pages/Podminky";
import ZOOZ from "./pages/ZOOZ";

const queryClient = new QueryClient();

const SUPPORTED = ["cz", "en", "de", "pl"] as const;
type Lang = (typeof SUPPORTED)[number];

function EnsureLangPrefix() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const seg = location.pathname.split("/")[1];
    if (!SUPPORTED.includes(seg as Lang)) {
      navigate(`/cz${location.pathname}`, { replace: true });
    }
  }, [location.pathname, navigate]);

  return null;
}

function LangShell() {
  const { lang } = useParams();
  const safeLang = (SUPPORTED.includes(lang as Lang) ? lang : "cz") as Lang;

  return (
    <LanguageProvider lang={safeLang}>
      <TooltipProvider>
        <ScrollToTop />
        <Toaster />
        <Sonner />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projekty" element={<Projekty />} />
          <Route path="/projekty/:slug" element={<ProjectDetail />} />
          <Route path="/mapa" element={<Mapa />} />
          <Route path="/estate-origin" element={<EstateOrigin />} />
          <Route path="/estate-elite" element={<EstateElite />} />
          <Route path="/estate-elite/vip" element={<EstateEliteVip />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/gdpr" element={<GDPR />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/podminky" element={<Podminky />} />
          <Route path="/zooz" element={<ZOOZ />} />
          {/* Legacy legal routes redirect */}
          <Route path="/legal/gdpr" element={<Navigate to="../gdpr" replace />} />
          <Route path="/legal/cookies" element={<Navigate to="../cookies" replace />} />
          <Route path="/legal/terms" element={<Navigate to="../podminky" replace />} />
          <Route path="/legal/privacy" element={<Navigate to="../zooz" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </LanguageProvider>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <EnsureLangPrefix />
    <Routes>
      <Route path="/:lang/*" element={<LangShell />} />
      <Route path="*" element={<Navigate to="/cz" replace />} />
    </Routes>
  </QueryClientProvider>
);

export default App;
