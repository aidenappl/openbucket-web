"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// true on the client, false during SSR and hydration: children render only
// after hydration, without a setState in an effect.
export default function ClientOnly({
  children,
}: {
  children: React.ReactNode;
}) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!mounted) return null;

  return <>{children}</>;
}
