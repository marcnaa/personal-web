import { useEffect } from "react";

export function useInitialHashScroll() {
  useEffect(() => {
    if (!window.location.hash) {
      return;
    }

    const target = document.querySelector(window.location.hash);

    if (target) {
      target.scrollIntoView({ block: "start" });
    }
  }, []);
}
