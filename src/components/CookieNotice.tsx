import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getChoice, setChoice, startAnalytics } from "../analytics";
import { analyticsId, cookieContent } from "../data/analytics";
import { useLanguage } from "../i18n";

const OPEN_EVENT = "cookies:open";

/** Asks before measuring anything. It does not get in the way of reading. */
export function CookieNotice() {
  const { language, pathTo } = useLanguage();
  const content = cookieContent[language];
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!analyticsId) {
      return;
    }
    const choice = getChoice();
    setIsOpen(!choice);
    if (choice === "accepted") {
      startAnalytics();
    }
    const open = () => setIsOpen(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!isOpen) {
    return null;
  }

  const choose = (choice: "accepted" | "rejected") => {
    setChoice(choice);
    setIsOpen(false);
  };

  return (
    <section className="cookie-notice" aria-label={content.ariaLabel}>
      <p>
        {content.text} <Link to={pathTo("privacy")}>{content.more}</Link>
      </p>
      <div>
        <button type="button" onClick={() => choose("rejected")}>
          {content.reject}
        </button>
        <button type="button" onClick={() => choose("accepted")}>
          {content.accept}
        </button>
      </div>
    </section>
  );
}

/** To change one's mind, as easily as it was chosen. */
export function CookieSettings() {
  const { language } = useLanguage();

  return analyticsId ? (
    <button className="cookie-settings" type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {cookieContent[language].settings}
    </button>
  ) : null;
}
