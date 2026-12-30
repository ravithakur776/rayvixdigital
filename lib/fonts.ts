import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";

/**
 * Playfair Display — Editorial serif strictly for large display headlines and pull-quotes.
 */
export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

/**
 * Inter — Clean grotesque sans-serif for body text, buttons, nav, prices, and cards.
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

/**
 * JetBrains Mono — Crisp monospace for eyebrows, labels, numbers, and badges.
 */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-mono-loaded",
});
