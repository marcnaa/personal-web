import { useEffect, useState } from "react";
import type { SiteContent } from "../data/siteContent";

const birthDate = new Date(2007, 9, 29, 23, 28, 0, 0);
const second = 1000;
const minute = 60 * second;
const hour = 60 * minute;
const day = 24 * hour;

type LifeParts = {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type LifeCounterSectionProps = {
  content: SiteContent["life"];
};

function padTime(value: number) {
  return value.toString().padStart(2, "0");
}

function getLifeParts(now = new Date()): LifeParts {
  if (now < birthDate) {
    return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = now.getFullYear() - birthDate.getFullYear();
  let lastBirthday = new Date(
    now.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate(),
    birthDate.getHours(),
    birthDate.getMinutes(),
  );

  if (now < lastBirthday) {
    years -= 1;
    lastBirthday = new Date(
      now.getFullYear() - 1,
      birthDate.getMonth(),
      birthDate.getDate(),
      birthDate.getHours(),
      birthDate.getMinutes(),
    );
  }

  const elapsedSinceBirthday = now.getTime() - lastBirthday.getTime();

  return {
    years,
    days: Math.floor(elapsedSinceBirthday / day),
    hours: Math.floor((elapsedSinceBirthday % day) / hour),
    minutes: Math.floor((elapsedSinceBirthday % hour) / minute),
    seconds: Math.floor((elapsedSinceBirthday % minute) / second),
  };
}

export function LifeCounterSection({ content }: LifeCounterSectionProps) {
  const [lifeParts, setLifeParts] = useState(() => getLifeParts());

  useEffect(() => {
    const timer = window.setInterval(() => setLifeParts(getLifeParts()), 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="life-section" id="about" data-theme-zone="dark">
      <div className="section-inner life-grid">
        <div className="life-note" data-reveal>
          <p className="section-kicker">{content.noteKicker}</p>
          <h2>{content.noteHeadline}</h2>
          <p>{content.noteBody}</p>
        </div>

        <div className="life-counter" data-reveal aria-live="polite">
          <p className="section-kicker">{content.counterKicker}</p>
          <div className="life-time" aria-label={content.counterAriaLabel}>
            <span>
              <strong>{lifeParts.years}</strong>
              <small>{content.yearsLabel}</small>
            </span>
            <span>
              <strong>{lifeParts.days}</strong>
              <small>{content.daysLabel}</small>
            </span>
            <span>
              <strong>{padTime(lifeParts.hours)}</strong>
              <small>{content.hoursLabel}</small>
            </span>
            <span>
              <strong>{padTime(lifeParts.minutes)}</strong>
              <small>{content.minutesLabel}</small>
            </span>
            <span>
              <strong>{padTime(lifeParts.seconds)}</strong>
              <small>{content.secondsLabel}</small>
            </span>
          </div>
          <h3>{content.counterHeadline}</h3>
          <p>{content.counterBody}</p>
          <p className="life-since">{content.sinceLabel}</p>
        </div>
      </div>
    </section>
  );
}
