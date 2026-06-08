import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TIC TAC Logistic",
    short_name: "TIC TAC",
    description:
      "Tanzania-based freight forwarding, clearing and forwarding company serving Tanzania, DR Congo, Zambia, Malawi and China trade lanes.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#1A2B6B",
    icons: [
      { src: "/nav-logo.png", sizes: "any", type: "image/png" },
    ],
  };
}
