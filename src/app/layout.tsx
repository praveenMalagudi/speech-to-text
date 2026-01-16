import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sound Level Meter",
  description: "Professional real-time sound level meter with frequency spectrum visualization",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
