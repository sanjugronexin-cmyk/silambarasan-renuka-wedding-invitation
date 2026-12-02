import type { Metadata, Viewport } from "next";
import { Lora, MonteCarlo, Libre_Baskerville } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const monteCarlo = MonteCarlo({
  variable: "--font-montecarlo",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Sacred Union — Wedding Invitation",
  description:
    "A cinematic South Indian wedding invitation celebrating sacred rituals, family blessings, and joyful moments.",
  openGraph: {
    title: "A Sacred Union — Wedding Invitation",
    description:
      "A cinematic South Indian wedding invitation celebrating sacred rituals, family blessings, and joyful moments.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FBE5CA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${monteCarlo.variable} ${libreBaskerville.variable} min-h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
