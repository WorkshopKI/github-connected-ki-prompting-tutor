import { Suspense } from "react";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AppModeProvider, useAppMode } from "@/contexts/AppModeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { StandaloneAuthProvider } from "@/contexts/StandaloneAuthContext";
import { SyncProvider } from "@/contexts/SyncContext";
import { StandaloneSyncProvider } from "@/contexts/StandaloneSyncContext";
import { OrgProvider } from "@/contexts/OrgContext";
import { GuestBanner } from "@/components/GuestBanner";
import { AppShell } from "@/components/AppShell";
import { TeamMembers } from "@/components/TeamMembers";
import { PendingReviews } from "@/components/PendingReviews";
import { LeitungZurueck } from "@/components/kurs/live/LeitungZurueck";
import Dashboard from "./pages/Dashboard";
import Library from "./pages/Library";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ModeSelection from "./pages/ModeSelection";
import { isKursEdition, isPublicPath, LEGACY_REDIRECTS } from "@/lib/edition";
import { ROUTES } from "@/lib/constants";

// Öffentlicher Kursbereich: ohne Login, ohne Moduswahl (Spec: docs/specs/2026-11-22-kurs-auftritt.md).
// Zwei Kurse mit denselben Seiten: /kurs (2 Tage) und /intensiv (3 Tage), Spec: docs/specs/2026-11-29-kurs-intensiv.md
const KursRoutes = lazy(() => import("./components/kurs/KursRoutes"));
const KurzlinkFolie = lazy(() => import("./pages/kurs/KurzlinkFolie"));
const ErklaertIndex = lazy(() => import("./pages/kurs/Erklaert").then((m) => ({ default: m.ErklaertIndex })));
const ErklaertDetail = lazy(() => import("./pages/kurs/Erklaert").then((m) => ({ default: m.ErklaertDetail })));

const Playground = lazy(() => import("./pages/Playground"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const Settings = lazy(() => import("./pages/Settings"));
const AdminParticipants = lazy(() => import("./pages/AdminParticipants"));
const AdminFeedback = lazy(() => import("./pages/AdminFeedback"));
const FeedbackButton = lazy(() => import("./components/feedback/FeedbackButton"));

const queryClient = new QueryClient();

const PlatformLayout = ({ children }: { children: React.ReactNode }) => (
  <AppShell>
    <LeitungZurueck />
    <GuestBanner />
    {children}
  </AppShell>
);

const WorkshopApp = () => (
  <AuthProvider>
    <SyncProvider>
      <OrgProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<PlatformLayout><Dashboard /></PlatformLayout>} />
            <Route path="/library" element={<PlatformLayout><Library /></PlatformLayout>} />
            <Route path="/onboarding" element={<PlatformLayout><Onboarding /></PlatformLayout>} />
            <Route path="/workspace" element={<Navigate to="/library" replace />} />
            <Route path="/analytics" element={<Navigate to="/" replace />} />
            <Route path="/settings" element={<PlatformLayout><Settings /></PlatformLayout>} />
            <Route path="/profil" element={<Navigate to="/settings" replace />} />
            <Route path="/admin/teilnehmer" element={<PlatformLayout><AdminParticipants /></PlatformLayout>} />
            <Route path="/admin/feedback" element={<PlatformLayout><AdminFeedback /></PlatformLayout>} />
            <Route path="/team" element={<PlatformLayout><TeamMembers /></PlatformLayout>} />
            <Route path="/reviews" element={<PlatformLayout><PendingReviews /></PlatformLayout>} />
            <Route path="/playground" element={<PlatformLayout><Playground /></PlatformLayout>} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FeedbackButton />
        </Suspense>
      </OrgProvider>
    </SyncProvider>
  </AuthProvider>
);

const StandaloneApp = () => (
  <StandaloneAuthProvider>
    <StandaloneSyncProvider>
      <OrgProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<PlatformLayout><Dashboard /></PlatformLayout>} />
            <Route path="/library" element={<PlatformLayout><Library /></PlatformLayout>} />
            <Route path="/onboarding" element={<PlatformLayout><Onboarding /></PlatformLayout>} />
            <Route path="/settings" element={<PlatformLayout><Settings /></PlatformLayout>} />
            <Route path="/admin/feedback" element={<PlatformLayout><AdminFeedback /></PlatformLayout>} />
            <Route path="/playground" element={<PlatformLayout><Playground /></PlatformLayout>} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FeedbackButton />
        </Suspense>
      </OrgProvider>
    </StandaloneSyncProvider>
  </StandaloneAuthProvider>
);

const PublicApp = () => (
  <Suspense fallback={null}>
    <Routes>
      {/* key je Kurs: Beim Wechsel zwischen den Kursen baut React die Seiten neu auf, kein Zustand des anderen Kurses bleibt stehen. */}
      <Route path="/kurs/*" element={<KursRoutes key="mit-ki-arbeiten" kurs="mit-ki-arbeiten" />} />
      <Route path="/intensiv/*" element={<KursRoutes key="intensiv" kurs="intensiv" />} />
      {/* Live-Beitritt entfernt (26.11.2026); gedruckte QR-Codes auf Folie 2 führen zur Kursübersicht. */}
      <Route path="/live" element={<Navigate to={ROUTES.KURS} replace />} />
      <Route path="/live/:code" element={<Navigate to={ROUTES.KURS} replace />} />
      {/* Kurzlinks und „KI erklärt“ ohne Kurs-Präfix gehören zum 2-Tage-Kurs (KursContext ohne Provider). */}
      <Route path="/f/:nr" element={<KurzlinkFolie />} />
      <Route path="/erklaert" element={<ErklaertIndex />} />
      <Route path="/erklaert/:slug" element={<ErklaertDetail />} />
    </Routes>
  </Suspense>
);

const AppContent = () => {
  const { mode, isChosen } = useAppMode();
  const location = useLocation();

  const alt = LEGACY_REDIRECTS[location.pathname.replace(/\/$/, "")];
  if (alt) return <Navigate to={alt} replace />;
  if (isPublicPath(location.pathname)) return <PublicApp />;
  // Kurs-Auftritt: Startseite ist immer die Kursübersicht, auch wenn im Browser schon ein Modus
  // gewählt wurde (das Dashboard steht dort nicht in der Navigation). Moduswahl erst bei den Übungen.
  if (isKursEdition() && location.pathname === "/") return <Navigate to="/kurs" replace />;

  if (!isChosen) {
    return (
      <Routes>
        <Route path="*" element={<ModeSelection />} />
      </Routes>
    );
  }

  return mode === "workshop" ? <WorkshopApp /> : <StandaloneApp />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppModeProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AppModeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
