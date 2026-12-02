import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PELAGIC: The Living Abyss",
    short_name: "PELAGIC",
    description: "An interactive 3D deep-sea expedition in the browser.",
    start_url: "/",
    display: "standalone",
    background_color: "#020810",
    theme_color: "#020810",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
