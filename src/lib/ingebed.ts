// FORMULIER_URL = het webadres van de app Formulier (sintmichiel-formulier), bv. https://sintmichiel-formulier.vercel.app.
// Het oude adres van deze app stuurt daarheen door.

/** Het adres van de app Formulier, of null als het niet ingesteld is. */
export function formulierOrigin(): string | null {
  const url = process.env.FORMULIER_URL?.trim();
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}
