import Meldingsformulier, { type SoortCode } from "./Meldingsformulier";
import Ingebed from "./Ingebed";
import { CAMPUSSEN } from "@/lib/constanten";
import { redirect } from "next/navigation";
import { formulierOrigin } from "@/lib/ingebed";

export const dynamic = "force-dynamic";

const SOORTEN: SoortCode[] = ["DEFECT", "TAAK", "GEVAARLIJK"];
const KEUZE: Record<SoortCode, string> = { DEFECT: "defect", TAAK: "taak", GEVAARLIJK: "gevaarlijk" };

export default async function Home({ searchParams }: { searchParams: Promise<{ soort?: string; ingebed?: string }> }) {
  const sp = await searchParams;
  const vasteSoort = SOORTEN.find((s) => s === sp.soort) ?? null;
  // Er is maar één meldformulier: het gecombineerde formulier (sintmichiel-formulier).
  // Wie dit adres rechtstreeks opent (oude link, bladwijzer, QR-code, app-icoon), gaat daarheen.
  const formulier = formulierOrigin();
  if (sp.ingebed !== "1" && formulier) {
    redirect(vasteSoort ? `${formulier}/?keuze=${KEUZE[vasteSoort]}` : `${formulier}/`);
  }
  const ouder = sp.ingebed === "1" ? formulier : null;
  return (
    <>
      {!ouder && <div className="balk" />}
      <main className="publiek">
        {!ouder && (
          <div className="publiek-kop">
            <img src="/logo.jpg" alt="Sint-Michiel" />
          </div>
        )}
        <Meldingsformulier campussen={[...CAMPUSSEN]} vasteSoort={vasteSoort} ouder={ouder} />
      </main>
      <Ingebed ouder={ouder} />
    </>
  );
}
