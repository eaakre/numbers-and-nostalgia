import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

// Gives Android a proper icon when someone adds the site to their home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "N & N",
    description: "Where statistics meet stories, and data discovers its soul.",
    start_url: "/",
    display: "browser",
    background_color: "#f7f2e6",
    theme_color: "#263442",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/images/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
