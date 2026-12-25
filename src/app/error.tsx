"use client";

import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/pro-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { reportError } from "@/services/monitor.service";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError("client.error.boundary", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 text-center">
        <div className="mb-5 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-failed/10">
            <FontAwesomeIcon
              icon={faTriangleExclamation}
              className="h-7 w-7 text-failed"
              aria-hidden="true"
            />
          </div>
        </div>

        <h1 className="mb-2 text-xl font-semibold text-primary">
          This page hit an error
        </h1>
        <p className="mb-6 text-sm leading-relaxed text-secondary">
          It has been reported. Try again, or reload the page if it keeps
          happening.
        </p>
        {error.digest && (
          <p className="mb-6 font-mono text-xs text-muted">
            Reference: {error.digest}
          </p>
        )}

        <Button type="button" onClick={reset} className="w-full">
          Try again
        </Button>
      </div>
    </div>
  );
}
