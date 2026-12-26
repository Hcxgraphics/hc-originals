import { useCallback, useEffect, useRef } from "react";

const KEY = "hc-companion";

/** Finds the page's sections in order and remembers the stop for the current profile. */
export function useCompanionJourney(path: string) {
  const index = useRef(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      index.current = saved?.path === path ? saved.index : 0; // a different profile starts over
    } catch {
      index.current = 0;
    }
  }, [path]);

  const stops = () =>
    [...document.querySelectorAll<HTMLElement>("section[id]")].filter((s) => s.offsetHeight > 120);

  const heading = useCallback((): HTMLElement | null => {
    const section = stops()[index.current];
    return (section ?? document).querySelector<HTMLElement>("h1, h2, h3");
  }, []);

  const next = useCallback(() => {
    const all = stops();
    if (!all.length) return null;
    index.current = (index.current + 1) % all.length;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ path, index: index.current }));
    } catch {}
    return all[index.current];
  }, [path]);

  return { heading, next };
}
