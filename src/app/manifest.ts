import type { MetadataRoute } from "next";

// Maakt het formulier installeerbaar als "app" op gsm (Zet op beginscherm / App installeren).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beheer meldingen – Sint-Michiel",
    short_name: "Beheer meldingen",
    description: "Beheer van taken, defecten en gevaarlijke situaties.",
    start_url: "/beheer",
    scope: "/",
    display: "standalone",
    background_color: "#f4f6f7",
    theme_color: "#2d5e69",
    lang: "nl-BE",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
