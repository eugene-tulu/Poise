import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Poise & Dash Events KE — Delivering Seamless Events, Nairobi",
  description:
    "Weddings, traditional ceremonies & celebrations planned so you can actually enjoy your day. 2026–2027 bookings now open. Nairobi, Kenya.",
  metadataBase: new URL("https://poiseanddash.co.ke"),
  openGraph: {
    title: "Poise & Dash Events KE — Delivering Seamless Events",
    description:
      "You should be a guest at your own wedding. 2026–2027 bookings now open. Nairobi, Kenya.",
    images: ["/og-poise.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Poise & Dash Events KE",
    description: "Delivering seamless events — so you can be present for your own day. 2026–2027 bookings open.",
    images: ["/og-poise.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${script.variable} antialiased`}>
      <body className="flex min-h-full flex-col bg-[#fdf8f0] text-[#1a1512]">{children}</body>
    </html>
  );
}
