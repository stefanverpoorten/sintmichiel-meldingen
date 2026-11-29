import { redirect } from "next/navigation";
import { formulierOrigin } from "@/lib/ingebed";

export const dynamic = "force-dynamic";

const KEUZE: Record<string, string> = { DEFECT: "defect", TAAK: "taak", GEVAARLIJK: "gevaarlijk" };

// Deze app heeft geen formulier meer: alle formulieren zitten in de app Formulier (sintmichiel-formulier).
// Wie dit adres opent (oude link, bladwijzer, QR-code, app-icoon), gaat daarheen; zonder FORMULIER_URL naar het beheer.
export default async function Home({ searchParams }: { searchParams: Promise<{ soort?: string }> }) {
  const sp = await searchParams;
  const formulier = formulierOrigin();
  if (!formulier) redirect("/beheer");
  const keuze = sp.soort ? KEUZE[sp.soort] : undefined;
  redirect(keuze ? `${formulier}/?keuze=${keuze}` : `${formulier}/`);
}
