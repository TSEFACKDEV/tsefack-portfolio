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
 * Default to the light theme. Only an explicit visitor choice stored in
 * localStorage switches the document to dark, and the class is set before
 * first paint so there is no flash.
 */
export const themeScript = `(function(){try{var d=document.documentElement;d.classList.add("js");var t=localStorage.getItem("theme");var dark=t==="dark";d.classList.toggle("dark",dark);d.style.colorScheme=dark?"dark":"light";}catch(e){}})();`;
