// Importing the service creates the browser Monitor before the app hydrates, so
// it installs its window `error` / `unhandledrejection` listeners early enough
// to capture an error thrown during hydration.
import "@/services/monitor.service";
