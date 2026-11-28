// Keuzelijsten voor het meldformulier in de app Formulier. Enkel voor die app (geheime sleutel).
import { NextResponse } from "next/server";
import { CAMPUSSEN, MAX_FOTOS } from "@/lib/constanten";
import { isFormulierApp } from "@/lib/formulierApp";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isFormulierApp(req)) return NextResponse.json({ fout: "Geen toegang" }, { status: 401 });
  return NextResponse.json(
    { versie: 1, campussen: [...CAMPUSSEN], maxFotos: MAX_FOTOS },
    { headers: { "Cache-Control": "no-store" } }
  );
}
