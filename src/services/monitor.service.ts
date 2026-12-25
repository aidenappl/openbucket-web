import {
  Monitor,
  type EmitOptions,
  type LogLevel,
} from "@aidenappleby/monitor-js";

const MONITOR_SERVICE = "openbucket-web";

/**
 * The route template of a pathname: /object/a/b.png → /object/[...object].
 * Groups events by page rather than by object, and keeps object keys (which
 * are user content) out of Monitor. The query string (?folder=) is dropped too.
 */
const normaliseRoute = (pathname: string): string => {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  if (path === "") return "/";
  if (path === "/object" || path.startsWith("/object/"))
    return "/object/[...object]";
  return path;
};

/** Fields merged into every browser event. An event's own data wins. */
const eventContext = (): Record<string, unknown> =>
  typeof window === "undefined"
    ? {}
    : { route: normaliseRoute(window.location.pathname) };

/**
 * Monitor with `route` on every event, including the SDK's own
 * client.error.uncaught and client.error.unhandled_rejection events (the
 * window `error` / `unhandledrejection` listeners it installs go through emit).
 */
class OpenBucketMonitor extends Monitor {
  override emit(name: string, level: LogLevel, opts: EmitOptions = {}): void {
    super.emit(name, level, {
      ...opts,
      data: { ...eventContext(), ...opts.data },
    });
  }
}

/**
 * Browser telemetry. Events go to this app's own /api/monitor route, which adds
 * the ingest key server-side: a key compiled into the bundle is readable by
 * anyone who loads the page. null during server rendering.
 */
const monitor: Monitor | null =
  typeof window !== "undefined"
    ? new OpenBucketMonitor({
        service: MONITOR_SERVICE,
        ingestUrl: "/api/monitor",
        apiKey: "",
        env:
          process.env.NODE_ENV === "production" ? "production" : "development",
        ignoreErrors: [
          // Thrown by browser extensions, not by this app.
          /(chrome|moz|safari(-web)?)-extension:\/\//,
          // A benign layout notification some browsers surface as an error.
          /ResizeObserver loop/,
        ],
      })
    : null;

type Reportable = {
  message?: unknown;
  stack?: unknown;
  digest?: unknown;
  name?: unknown;
};

/** Reports an error caught by an error boundary or a handler. */
const reportError = (
  name: string,
  error: unknown,
  data: Record<string, unknown> = {},
): void => {
  if (!monitor) return;
  const e = (
    typeof error === "object" && error !== null ? error : {}
  ) as Reportable;
  monitor.error(name, {
    data: {
      ...data,
      message: typeof e.message === "string" ? e.message : String(error),
      error_type: typeof e.name === "string" ? e.name : undefined,
      stack: typeof e.stack === "string" ? e.stack : undefined,
      digest: typeof e.digest === "string" ? e.digest : undefined,
    },
  });
};

export { MONITOR_SERVICE, monitor, normaliseRoute, reportError };
