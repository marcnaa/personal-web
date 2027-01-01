import { useEffect } from "react";

export function useScrollTheme() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const updateTheme = () => {
      const zones = document.querySelectorAll<HTMLElement>("[data-theme-zone]");

      if (!zones.length) {
        return;
      }

      const activationLine = window.innerHeight * 0.82;
      let activeTheme = "light";

      zones.forEach((zone) => {
        const rect = zone.getBoundingClientRect();

        if (rect.top <= activationLine) {
          activeTheme = zone.dataset.themeZone || "light";
        }
      });

      if (root.dataset.theme !== activeTheme) {
        root.dataset.theme = activeTheme;
      }
    };

    const requestUpdate = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateTheme();
      });
    };

    updateTheme();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    // The game turns its own section to night as the goat climbs.
    const observer = new MutationObserver(requestUpdate);
    observer.observe(document.body, { attributeFilter: ["data-theme-zone"], subtree: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);
}
