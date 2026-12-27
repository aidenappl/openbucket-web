import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "react-loading-skeleton/dist/skeleton.css";
import AppShell from "@/components/AppShell";
import { THEME_COLOR, THEME_SCRIPT } from "@/lib/theme";

export const metadata: Metadata = {
  title: "OpenBucket - Appleby Cloud",
  applicationName: "OpenBucket",
  // Installed from Safari (Share > Add to Home Screen) the app runs standalone,
  // under a transparent status bar: globals.css pads every edge-pinned surface
  // by the safe-area insets.
  appleWebApp: {
    capable: true,
    title: "OpenBucket",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon/favicon.ico",
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  // The top bar's colour. The device's scheme picks one before the page runs;
  // ThemeProvider then points both at the theme picked in the app.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* A constant from lib/theme.ts, never request data. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body
        className="bg-background text-primary flex flex-col ob-full-h"
        suppressHydrationWarning={true}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
