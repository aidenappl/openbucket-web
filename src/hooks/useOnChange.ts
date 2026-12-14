import { useState } from "react";

/**
 * Runs `onChange` during render on the first render and whenever any of `deps`
 * changes (Object.is, like effect deps). `onChange` may only set this
 * component's state: this is React's "adjust state when a prop changes"
 * pattern, the replacement for a useEffect that only resets state (which the
 * react-hooks/set-state-in-effect rule rejects). Unlike the effect, the reset
 * lands before paint, so the stale state never flashes.
 */
export function useOnChange(deps: readonly unknown[], onChange: () => void) {
  const [prev, setPrev] = useState<readonly unknown[] | null>(null);
  if (
    prev === null ||
    prev.length !== deps.length ||
    deps.some((d, i) => !Object.is(d, prev[i]))
  ) {
    setPrev(deps);
    onChange();
  }
}
