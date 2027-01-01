import type { SectionContent } from "../data/sectionContent";

export function MapArrow({ isOneWay = false }: { isOneWay?: boolean }) {
  return (
    <svg className="jibo-map__arrow" viewBox="0 0 64 24" aria-hidden="true">
      <path d={`M5 13C22 10 41 10 59 12M51 5L59 12L50 20${isOneWay ? "" : "M13 5L5 13L14 20"}`} />
    </svg>
  );
}

/** What Jibo Harness is made of, and who talks to whom. */
export function JiboMap({ content }: { content: SectionContent["jibo"]["how"] }) {
  const [server, mac] = content.listeners;

  return (
    <div className="jibo-map" role="group" aria-label={content.mapLabel} data-reveal>
      <div className="jibo-map__box">
        <strong>{content.phone.title}</strong>
        <span>{content.phone.text}</span>
      </div>
      <MapArrow />
      <div className="jibo-map__box jibo-map__robot">
        <p className="handwritten">{content.robotLabel}</p>
        <ul>
          {content.robotParts.map((part) => (
            <li key={part.title}>
              <strong>{part.title}</strong>
              <span>{part.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <MapArrow />
      <div className="jibo-map__help">
        <div className="jibo-map__box">
          <strong>{server.title}</strong>
          <span>{server.text}</span>
        </div>
        <span className="handwritten">{content.or}</span>
        <div className="jibo-map__box">
          <strong>{mac.title}</strong>
          <span>{mac.text}</span>
        </div>
      </div>
      <MapArrow />
      <div className="jibo-map__box">
        <strong>{content.model.title}</strong>
        <span>{content.model.text}</span>
      </div>
    </div>
  );
}
