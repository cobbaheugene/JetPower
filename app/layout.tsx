import type { Metadata } from "next";
import { sora, inter } from '../lib/fonts';
import "./globals.css";

export const metadata: Metadata = {
  title: "VoltTech - Revolutionary Car Battery Technology",
  description: "Experience the future of automotive energy storage with VoltTech's advanced battery solutions. Featuring rapid charging, long life, and intelligent temperature management.",
  keywords: "car battery, electric vehicle, EV battery, lithium ion, rapid charging, automotive technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${inter.variable} antialiased font-sans bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
