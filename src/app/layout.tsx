import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hotel Taj Signature | Luxury Boutique Hotel in Agra",
  description: "Experience luxury and comfort at Hotel Taj Signature, Agra. Just 10 minutes from the Taj Mahal. 30 elegantly designed rooms, grand banquet hall for weddings & events. Book now!",
  keywords: ["Hotel Taj Signature", "Agra hotel", "Taj Mahal hotel", "boutique hotel Agra", "banquet hall Agra", "wedding venue Agra", "luxury hotel India"],
  authors: [{ name: "Hotel Taj Signature" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Hotel Taj Signature | Luxury Boutique Hotel in Agra",
    description: "Just 10 minutes from the Taj Mahal. 30 rooms, grand banquet hall for weddings & events.",
    siteName: "Hotel Taj Signature",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Taj Signature | Luxury Boutique Hotel in Agra",
    description: "Just 10 minutes from the Taj Mahal. 30 rooms, grand banquet hall for weddings & events.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
