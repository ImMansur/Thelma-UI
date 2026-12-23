import { useEffect } from "react";

// Fades in [data-reveal] elements as they enter the viewport. Only elements that start below
// the fold are hidden, so nothing flashes on load or disappears when JavaScript is unavailable.
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.remove("is-pending");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const element of pending) {
      element.classList.add("is-pending");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of pending) element.classList.remove("is-pending");
    };
  }, []);
}
