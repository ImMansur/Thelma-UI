import { useEffect, useRef } from "react";

// Pins the hero while the next section slides over it. Exposes the progress (0 to 1) as --cover
// on both sections. Heroes taller than the screen scroll to their end before they pin.
export function useCoverScroll() {
  const heroRef = useRef<HTMLElement>(null);
  const coverRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const cover = coverRef.current;
    if (!hero || !cover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pinStart = 0;
    let distance = 1;

    const update = () => {
      const progress = Math.min(Math.max((window.scrollY - pinStart) / distance, 0), 1);
      const value = progress.toFixed(4);
      hero.style.setProperty("--cover", value);
      cover.style.setProperty("--cover", value);
    };
    const measure = () => {
      const viewport = document.documentElement.clientHeight;
      const naturalTop = hero.previousElementSibling?.getBoundingClientRect().height ?? 0;
      const top = Math.min(naturalTop, viewport - hero.offsetHeight);
      pinStart = naturalTop - top;
      distance = Math.min(hero.offsetHeight, viewport - naturalTop);
      hero.style.setProperty("--hero-top", `${top}px`);
      update();
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(hero);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      hero.style.removeProperty("--hero-top");
      hero.style.removeProperty("--cover");
      cover.style.removeProperty("--cover");
    };
  }, []);

  return { heroRef, coverRef };
}
