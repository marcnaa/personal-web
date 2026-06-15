import { useEffect, useState } from "react";
import type { SiteContent } from "../data/siteContent";

type SiteNavProps = {
  content: SiteContent["nav"];
};

type NavLink = {
  id: string;
  label: string;
};

export function SiteNav({ content }: SiteNavProps) {
  const links: NavLink[] = [
    { id: "top", label: content.home },
    { id: "timeline", label: content.story },
    { id: "now", label: content.now },
    { id: "work", label: content.work },
    { id: "music", label: content.music },
    { id: "contact", label: content.contact },
  ];

  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("top");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = scrollable > 0 ? window.scrollY / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, scrolled)));
      setIsScrolled(window.scrollY > window.innerHeight * 0.6);

      const activationLine = window.innerHeight * 0.4;
      let current = links[0].id;
      for (const link of links) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    const requestUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content]);

  return (
    <nav className="site-nav" aria-label={content.ariaLabel}>
      <span className="site-nav__progress" aria-hidden="true" style={{ scale: `${progress} 1` }} />
      <ul className="site-nav__links">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              className={activeId === link.id ? "is-active" : ""}
              aria-current={activeId === link.id ? "true" : undefined}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#top"
        className={`site-nav__top${isScrolled ? " is-visible" : ""}`}
        aria-label={content.backToTop}
      >
        <span aria-hidden="true" />
      </a>
    </nav>
  );
}
