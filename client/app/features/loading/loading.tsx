import { createContext, useContext, useMemo, useState } from "react";

type LoadingContextValue = {
    isLoading: boolean;
    show: () => void;
    hide: () => void;
    withLoading: <T>(fn: () => Promise<T>) => Promise<T>;
}

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(false);

    const value = useMemo<LoadingContextValue>(() => {
        const show = () => setIsLoading(true);
        const hide = () => setIsLoading(false);

        const withLoading = async <T,>(fn: () => Promise<T>) => {
        show();
        try {
            return await fn();
        } finally {
            hide();
        }
        };

        return { isLoading, show, hide, withLoading };
    }, []);

    return (
        <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
    );
}

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error("useLoading must be used within LoadingProvider");
  return ctx;
}