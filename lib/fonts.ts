import { Plus_Jakarta_Sans, Inter } from "next/font/google";

/**
 * Plus Jakarta Sans — Bold modern sans-serif display font for all headlines.
 */
export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

/**
 * Inter — Clean readable sans-serif for body text, labels, and UI.
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});
