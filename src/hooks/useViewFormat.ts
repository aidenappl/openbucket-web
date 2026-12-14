import { useCallback, useSyncExternalStore } from 'react';

type ViewFormat = "grid" | "list";

const KEY = "viewFormat";
const EVENT = "viewformatchange";

const subscribe = (onChange: () => void) => {
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
};

// Read from localStorage on the client; null during SSR and hydration.
const getSnapshot = (): ViewFormat =>
    (localStorage.getItem(KEY) as ViewFormat) || "list";
const getServerSnapshot = (): ViewFormat | null => null;

export const useViewFormat = () => {
    const format = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const setFormat = useCallback((next: ViewFormat) => {
        localStorage.setItem(KEY, next);
        window.dispatchEvent(new Event(EVENT));
    }, []);

    return {
        format,
        setFormat
    };
};
