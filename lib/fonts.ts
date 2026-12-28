import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Playfair Display — Legacy editorial serif for inner pages until rollout.
 * Loaded with display: swap for performance.
 */
export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
});

/**
 * Plus Jakarta Sans — Bold modern sans-serif display font for dark-minimal headlines.
 * Loaded with display: swap for performance.
 */
export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

/**
 * Inter — Clean readable sans-serif for body text, labels, and UI.
 * Loaded with display: swap for performance.
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});
