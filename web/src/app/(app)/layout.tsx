import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
// The font files are in src/fonts and declared in tokens.css: no request to Google.
import "../globals.css";

export const metadata: Metadata = {
  title: "Klopfo (demo)",
  description: "Demo with invented data: see which jobs in Germany you can really get.",
  robots: { index: false },
};

export { viewport } from "@/lib/viewport";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
