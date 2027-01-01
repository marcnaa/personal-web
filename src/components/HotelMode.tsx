import { placesContent } from "../data/placesContent";
import type { Language } from "../data/siteContent";

/** What having a Jibo in a hotel room would be like: a proof of concept. */
export function HotelMode({ language }: { language: Language }) {
  const { greeting, steps } = placesContent[language];

  return (
    <div className="hotel-mode" data-reveal>
      <p className="jibo-map__box hotel-mode__says">
        <q lang={language === "en" ? "en" : "es"}>{greeting}</q>
      </p>
      <dl>
        {steps.map((step) => (
          <div key={step.label}>
            <dt>{step.label}</dt>
            <dd>{step.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
