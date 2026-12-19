import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Calvin Klein Tsefack — Fullstack Developer",
    short_name: "Tsefack",
    description:
      "Portfolio of Calvin Klein Tsefack, fullstack developer and software engineering student based in Douala, Cameroon.",
    start_url: "/",
    display: "standalone",
    background_color: "#05080d",
    theme_color: "#05080d",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
