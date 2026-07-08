import { useEffect, useState } from "react";
import { PencilUnderline } from "./PencilMarks";

export function SiteBrand() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsCollapsed(window.scrollY > 80);
    };

    const requestUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <a href="#top" className={`site-brand${isCollapsed ? " is-collapsed" : ""}`}>
      M<span className="site-brand__rest">arc Noguera</span>
      <PencilUnderline className="site-brand__underline" />
    </a>
  );
}
