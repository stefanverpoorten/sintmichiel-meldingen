// Herkent verzoeken van de app Formulier (sintmichiel-formulier) aan de gedeelde geheime sleutel
// FORMULIER_SLEUTEL. Alleen die app mag gegevens doorsturen en de keuzelijsten opvragen.
import { timingSafeEqual } from "crypto";

export function isFormulierApp(req: Request): boolean {
  const sleutel = process.env.FORMULIER_SLEUTEL?.trim();
  if (!sleutel || sleutel.length < 20) return false;
  const kop = req.headers.get("authorization") ?? "";
  const gegeven = kop.startsWith("Bearer ") ? kop.slice(7).trim() : "";
  const a = Buffer.from(gegeven);
  const b = Buffer.from(sleutel);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * IP-adres van de gebruiker voor de limiet per IP-adres.
 * Komt het verzoek van de app Formulier, dan geeft die het echte adres door in x-client-ip.
 */
export function gebruikerIp(req: Request, vanFormulier: boolean): string {
  if (vanFormulier) return req.headers.get("x-client-ip")?.trim() || "onbekend";
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "onbekend"
  );
}
