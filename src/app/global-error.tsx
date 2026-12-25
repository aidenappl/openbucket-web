"use client";

import { useEffect } from "react";
import { reportError } from "@/services/monitor.service";

// Replaces the root layout when the layout itself fails, so it renders its own
// document and cannot rely on the app's stylesheet. The colours follow the
// system theme through one inline <style>; the app's theme toggle is gone here.
const CSS = `
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
background:#fafafa;color:#18181b;font-family:system-ui,-apple-system,sans-serif}
.ge-muted{color:#71717a}.ge-ref{color:#a1a1aa}
.ge-btn{height:40px;padding:0 20px;border-radius:8px;border:none;background:#2563eb;
color:#fff;font-size:14px;font-weight:500;cursor:pointer}
@media (prefers-color-scheme:dark){body{background:#09090b;color:#f4f4f5}
.ge-muted{color:#a1a1aa}.ge-ref{color:#71717a}}
`;

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError("client.error.global", error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>OpenBucket - Appleby Cloud</title>
        <style>{CSS}</style>
      </head>
      <body>
        <main style={{ maxWidth: 420, padding: 32, textAlign: "center" }}>
          <h1 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 8px" }}>
            This page couldn&apos;t load
          </h1>
          <p
            className="ge-muted"
            style={{ fontSize: 14, lineHeight: 1.5, margin: "0 0 24px" }}
          >
            The error has been reported. Try again, or reload the page if it
            keeps happening.
          </p>
          {error.digest && (
            <p
              className="ge-ref"
              style={{
                fontSize: 12,
                fontFamily: "ui-monospace, monospace",
                margin: "0 0 24px",
              }}
            >
              Reference: {error.digest}
            </p>
          )}
          <button type="button" onClick={reset} className="ge-btn">
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
