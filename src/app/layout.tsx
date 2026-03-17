import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Lato,
  Roboto_Condensed,
} from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  weight: ["700"],
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
  display: "swap",
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ServiMedical Group SAS",
    template: "%s | ServiMedical Group SAS",
  },
  description:
    "ServiMedical Group SAS distribuye soluciones de esterilización hospitalaria, dental y de laboratorio en Colombia.",
  metadataBase: new URL("https://www.servimedicalgroup.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO">
      <body
        className={`${barlowCondensed.variable} ${lato.variable} ${robotoCondensed.variable} bg-white font-sans text-text antialiased`}
      >
        <TopBar />
        <Navbar />
        <main className="min-h-[calc(100vh-13rem)]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
