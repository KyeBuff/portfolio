import { useEffect, useState } from "preact/hooks";

/**
 * True once the element matching `selector` has scrolled entirely above the
 * viewport; false again if the user scrolls back up past it. Selector-based
 * (rather than a ref) because the target lives in a sibling Astro component,
 * not inside this island's own render tree.
 */
export function useScrolledPast(selector: string): boolean {
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const target = document.querySelector(selector);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolledPast(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [selector]);

  return scrolledPast;
}
