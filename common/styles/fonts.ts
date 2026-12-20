import { Plus_Jakarta_Sans, Geist, JetBrains_Mono, Fraunces } from "next/font/google";

export const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
export const jetBrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap", weight: ["400", "500"] });

/* Fraunces hanya untuk headline besar, tanpa italic. */
export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal"],
  weight: ["400", "500", "600"],
});
