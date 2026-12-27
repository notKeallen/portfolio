import { type RefObject, useEffect, useEffectEvent, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

/** Whether the visitor asks for less motion, right now. For event handlers. */
export const wantsCalm = () => window.matchMedia(query).matches;

function watch(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** The same as a value for rendering, kept up to date. */
export const useCalm = () => useSyncExternalStore(watch, wantsCalm, () => false);

/** Plays an animation once, when the element first comes into view. Never if the visitor asks for less motion. */
export function useArrival(element: RefObject<HTMLElement | null>, play: () => void) {
  const arrive = useEffectEvent(play);

  useEffect(() => {
    if (!element.current || wantsCalm()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        arrive();
      },
      { threshold: 0.6 },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [element]);
}
