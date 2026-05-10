import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlightFolio — Turn Pilot Logbooks Into Professional Portfolios",
  description: "Transform your pilot flight logs into interactive visualizations and a stunning professional portfolio website. Built for commercial pilots, flight instructors, and aviation professionals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fbe1e6be-ca69-4bf0-8b57-59f7756c6e72"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
