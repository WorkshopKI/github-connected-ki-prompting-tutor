import { Navigate, useParams } from "react-router-dom";
import { useKurs } from "@/contexts/KursContext";

/**
 * Kurzlink /f/:nr aus den QR-Codes der Folien des 2-Tage-Kurses (ohne Kurs-Provider, also dessen Fahrplan):
 * führt zur passenden Seite in der App. Ändert sich eine Route, bleibt der gedruckte QR-Code gültig;
 * nur fahrplan.json anpassen.
 */
export default function KurzlinkFolie() {
  const { fs, fp, kursPfad } = useKurs();
  const { nr } = useParams();
  const n = Number(nr);
  if (!Number.isInteger(n) || n < 1 || n > fs.anzahl) return <Navigate to={kursPfad("folien")} replace />;
  return <Navigate to={fp.linkFuerFolie(n)} replace />;
}
