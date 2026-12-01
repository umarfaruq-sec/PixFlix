import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Shell from "@/components/Shell";
import Splash from "@/components/Splash";

export const metadata: Metadata = { title: "Pixflix", description: "Find what to watch. Stop scrolling. Start watching." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2563eb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Splash />
          <Suspense fallback={null}><Shell>{children}</Shell></Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
