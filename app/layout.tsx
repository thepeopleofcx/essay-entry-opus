import type { Metadata } from "next";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";

export const metadata: Metadata = {
  title: "What If It All Goes Right? — William & Mary",
  description: "A Front-Line Dispatch from deep within the AI Transition",
  openGraph: {
    title: "What If It All Goes Right?",
    description: "A Front-Line Dispatch from deep within the AI Transition by William & Mary",
    type: "article",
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
        <CursorGlow />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
