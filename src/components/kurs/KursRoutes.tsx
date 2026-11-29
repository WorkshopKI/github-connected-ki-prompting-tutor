/* ── Routen eines Kurses ──
 * Hängt in App.tsx an `/kurs/*` (mit-ki-arbeiten) und `/intensiv/*` (intensiv) und legt den `KursProvider`
 * um alle Seiten. Gleiche Seiten für beide Kurse; was ein Kurs nicht hat, steht in seiner `KursDef`:
 * Leitstand nur mit `leitstand`. „KI erklärt“ hängt beim 2-Tage-Kurs weiter an /erklaert (App.tsx),
 * beim 3-Tage-Kurs unter /intensiv/erklaert. `/f/:nr` (Kurzlinks) bleibt außerhalb, nur 2-Tage-Kurs.
 * Unbekannte Modul-IDs zeigt die Modulseite als „gibt es nicht“.
 * Spec: docs/specs/2026-11-29-kurs-intensiv.md (§3.1)
 */
import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { lazyWithRetry as lazy } from "@/lib/lazyWithRetry";
import { KursProvider } from "@/contexts/KursContext";
import { KURSE, type KursId } from "@/data/kurs/kurse";

const KursHome = lazy(() => import("@/pages/kurs/KursHome"));
const KursModulPage = lazy(() => import("@/pages/kurs/KursModulPage"));
const KursStand = lazy(() => import("@/pages/kurs/KursStand"));
const KursGruppen = lazy(() => import("@/pages/kurs/KursGruppen"));
const KursVorlagen = lazy(() => import("@/pages/kurs/KursVorlagen"));
const KursProfi = lazy(() => import("@/pages/kurs/KursProfi"));
const KursFolien = lazy(() => import("@/pages/kurs/KursFolien"));
const KursPraesentation = lazy(() => import("@/pages/kurs/KursPraesentation"));
const KursLeitstand = lazy(() => import("@/pages/kurs/KursLeitstand"));
const KursUebungen = lazy(() => import("@/pages/kurs/KursUebungen"));
const KursCheck = lazy(() => import("@/pages/kurs/KursCheck"));
const KursSpickzettel = lazy(() => import("@/pages/kurs/KursSpickzettel"));
const KursTools = lazy(() => import("@/pages/kurs/KursTools"));
const KursSkript = lazy(() => import("@/pages/kurs/KursSkript"));
const ErklaertIndex = lazy(() => import("@/pages/kurs/Erklaert").then((m) => ({ default: m.ErklaertIndex })));
const ErklaertDetail = lazy(() => import("@/pages/kurs/Erklaert").then((m) => ({ default: m.ErklaertDetail })));

export default function KursRoutes({ kurs }: { kurs: KursId }) {
  const def = KURSE[kurs];
  return (
    <KursProvider kurs={kurs}>
      <Suspense fallback={null}>
        <Routes>
          <Route index element={<KursHome />} />
          <Route path="stand" element={<KursStand />} />
          <Route path="gruppen" element={<KursGruppen />} />
          <Route path="vorlagen" element={<KursVorlagen />} />
          <Route path="profi" element={<KursProfi />} />
          <Route path="uebungen" element={<KursUebungen />} />
          <Route path="check" element={<KursCheck />} />
          <Route path="spickzettel" element={<KursSpickzettel />} />
          <Route path="tools" element={<KursTools />} />
          <Route path="skript" element={<KursSkript />} />
          <Route path="folien" element={<KursFolien />} />
          <Route path="praesentation" element={<KursPraesentation />} />
          {def.leitstand && <Route path="leitstand" element={<KursLeitstand />} />}
          {def.erklaert !== "/erklaert" && <Route path="erklaert" element={<ErklaertIndex />} />}
          {def.erklaert !== "/erklaert" && <Route path="erklaert/:slug" element={<ErklaertDetail />} />}
          <Route path=":id" element={<KursModulPage />} />
          <Route path="*" element={<Navigate to={def.basis} replace />} />
        </Routes>
      </Suspense>
    </KursProvider>
  );
}
