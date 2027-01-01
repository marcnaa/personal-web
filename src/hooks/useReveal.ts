import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // As soon as it comes in, so that nobody waits for a text that is already on screen.
      { rootMargin: "0px 0px -4% 0px" },
    );

    elements.forEach((element) => {
      const { top } = element.getBoundingClientRect();

      if (top < window.innerHeight * 1.12) {
        element.classList.add("is-visible");
        return;
      }

      element.classList.add("will-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);
}
