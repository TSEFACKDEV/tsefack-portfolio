import { Chakra_Petch, Sora } from "next/font/google";

/**
 * Two families only:
 * - Chakra Petch: display, labels, telemetry figures.
 * - Sora: body copy.
 */
export const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-chakra",
  display: "swap",
});

export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const fontClassName = `${chakraPetch.variable} ${sora.variable}`;

/**
 * The site is dark-only. The boot script marks the document as scripted
 * (used by CSS-only reveals) and locks the colour scheme; it never stores a
 * theme preference anymore.
 */
export const themeScript = `(function(){try{var d=document.documentElement;d.classList.add("js");d.style.colorScheme="dark";}catch(e){}})();`;
