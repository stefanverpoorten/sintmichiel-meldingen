import type { NextConfig } from "next";

// Geen enkele pagina van deze app mag in een kader getoond worden.

const nextConfig: NextConfig = {
  serverExternalPackages: ["sharp"],
  // Het formulier en het beheer nooit uit de browsercache tonen: altijd de nieuwste versie.
  async headers() {
    const geenCache = [{ key: "Cache-Control", value: "no-store, no-cache, must-revalidate, max-age=0" }];
    const geenKader = [
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Frame-Options", value: "DENY" },
    ];
    return [
      { source: "/:pad*", headers: geenKader },
      { source: "/beheer/:pad*", headers: geenCache },
      { source: "/aanmelden", headers: geenCache },
    ];
  },
};

export default nextConfig;
