import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { RoleProvider } from "@/lib/role-context";
import { Toaster } from "react-hot-toast";
import dynamic from "next/dynamic";

const inter = Inter({ subsets: ["latin"] });

// Load Three.js background client-side only
const AgriBackground = dynamic(() => import("@/components/AgriBackground"), {
  ssr: false,
});

export const metadata: Metadata = {
  title: "AgriTraceTN — Blockchain Farm-to-Fork | TNI26040",
  description:
    "Tamil Nadu's blockchain-powered agri-food supply chain traceability. Tamil voice input, QR scanning, offline-first PWA. Farm to Fork in 2 seconds.",
  keywords: "blockchain, supply chain, agri, Tamil Nadu, traceability, farm to fork",
  manifest: "/manifest.json",
  themeColor: "#16a34a",
  openGraph: {
    title: "AgriTraceTN — Blockchain Supply Chain",
    description: "Farm to Fork Traceability for Tamil Nadu",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ta-IN">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        {/* Preload Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        {/* ✨ Full-screen Three.js Agricultural Background */}
        <AgriBackground />

        <RoleProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "rgba(10, 26, 14, 0.92)",
                color: "#f0fdf4",
                border: "1px solid rgba(34,197,94,0.35)",
                borderRadius: "12px",
                backdropFilter: "blur(16px)",
                fontSize: "14px",
              },
              success: {
                iconTheme: { primary: "#22c55e", secondary: "#0a1a0e" },
              },
              error: {
                iconTheme: { primary: "#ef4444", secondary: "#0a1a0e" },
              },
            }}
          />
        </RoleProvider>
      </body>
    </html>
  );
}
