import { useEffect } from "react";

export function useScrollTheme() {
  useEffect(() => {
    const root = document.documentElement;
    const zones = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-zone]"));

    if (!zones.length) {
      return;
    }

    let frame = 0;

    const updateTheme = () => {
      const activationLine = window.innerHeight * 0.82;
      const activeTheme = zones.reduce<"light" | "dark">((theme, zone) => {
        const rect = zone.getBoundingClientRect();

        if (rect.top <= activationLine) {
          return zone.dataset.themeZone === "dark" ? "dark" : "light";
        }

        return theme;
      }, "light");

      root.dataset.theme = activeTheme;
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

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);
}
