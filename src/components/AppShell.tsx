"use client";

import Navigation from "@/components/Navigation";
import ClientOnly from "@/components/ClientOnly";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/store/StoreProvider";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { config } from "@fortawesome/fontawesome-svg-core";

// layout.tsx imports Font Awesome's stylesheet; don't inject it a second time.
config.autoAddCss = false;

// Routes that render their own full-screen shell and <main> (no nav chrome).
const BARE_ROUTES = ["/login"];

/**
 * Everything inside <body>: providers, skip link, Navigation, <main> and the
 * Toaster. It is a client component because the bare-route check reads the
 * pathname; layout.tsx stays a server component so it can export `metadata`
 * and `viewport` (the home-screen app settings).
 */
export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBare = BARE_ROUTES.includes(pathname);

  return (
    <ThemeProvider>
      <StoreProvider>
        <AuthProvider>
          {/* Styled through the token layer so toasts follow light/dark like
              everything else; the library default is a white card. The
              container clears the home indicator in the installed app. */}
          <Toaster
            position="bottom-right"
            containerStyle={{
              top: "calc(16px + var(--safe-t))",
              right: "calc(16px + var(--safe-r))",
              bottom: "calc(16px + var(--safe-b))",
              left: "calc(16px + var(--safe-l))",
            }}
            toastOptions={{
              style: {
                background: "var(--surface-elevated)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-strong)",
                fontSize: "0.875rem",
                maxWidth: "28rem",
              },
            }}
          />
          {!isBare && (
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-[calc(0.75rem+var(--safe-t))] focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
            >
              Skip to content
            </a>
          )}
          {!isBare && <Navigation />}
          {isBare ? (
            <div className="flex-1">
              <ClientOnly>{children}</ClientOnly>
            </div>
          ) : (
            <main
              id="main"
              tabIndex={-1}
              className="ob-main mx-auto w-full max-w-[var(--max-page-width)] flex-1 px-4 pt-6 focus:outline-none sm:px-6 lg:px-10"
            >
              <ClientOnly>{children}</ClientOnly>
            </main>
          )}
        </AuthProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
