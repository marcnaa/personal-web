import { VoiceSample } from "../components/VoiceSample";
import type { SectionContent } from "../data/sectionContent";
import { voiceSamples } from "../data/voiceSamples";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

function MapArrow() {
  return (
    <svg className="jibo-map__arrow" viewBox="0 0 64 24" aria-hidden="true">
      <path d="M5 13C22 10 41 10 59 12M13 5L5 13L14 20M51 5L59 12L50 20" />
    </svg>
  );
}

function JiboMap({ content }: { content: SectionContent["jibo"]["how"] }) {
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

export function JiboPage() {
  const { sections } = useLanguage();
  const content = sections.jibo;

  useScrollTheme();
  useReveal();

  return (
    <div className="subpage">
      <section className="jibo-section" data-theme-zone="light">
        <div className="section-inner">
          <div className="section-heading">
            <p className="section-kicker">{content.kicker}</p>
            <h1>{content.headline}</h1>
            <p className="section-lede">{content.lede}</p>
          </div>

          <h2 className="jibo-story-title">{content.storyHeadline}</h2>
          <div className="jibo-story">
            <div>
              <figure className="jibo-photo">
                <img src="/timeline-jibo-nao.webp" alt={content.thenDate} width="1080" height="1475" />
                <figcaption className="handwritten">{content.thenCaption}</figcaption>
              </figure>
              <p className="section-kicker">{content.thenDate}</p>
              <p className="jibo-text">{content.thenText}</p>
            </div>
            <div>
              <figure className="jibo-photo">
                <img src="/jibo.jpeg" alt={content.nowDate} width="480" height="853" loading="lazy" />
                <figcaption className="handwritten">{content.nowCaption}</figcaption>
              </figure>
              <p className="section-kicker">{content.nowDate}</p>
              {content.nowText.map((paragraph) => (
                <p className="jibo-text" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="jibo-section" id="voice" data-theme-zone="dark">
        <div className="section-inner">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">{content.voice.kicker}</p>
            <h2>{content.voice.headline}</h2>
          </div>
          <div className="jibo-voice">
            <div data-reveal>
              {content.voice.body.map((paragraph) => (
                <p className="jibo-text" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <div className="jibo-samples">
                {voiceSamples.map((sample) => (
                  <VoiceSample key={sample.language} sample={sample} />
                ))}
              </div>
            </div>
            <dl className="jibo-specs" data-reveal>
              {content.voice.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>
                    {spec.value}
                    {spec.detail ? <small>{spec.detail}</small> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <h3 className="jibo-choices-title" data-reveal>
            {content.voice.choicesHeadline}
          </h3>
          <div className="jibo-columns jibo-columns--two" data-reveal>
            {content.voice.choices.map((choice) => (
              <section key={choice.title}>
                <h4>{choice.title}</h4>
                <p>{choice.text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="jibo-section" data-theme-zone="light">
        <div className="section-inner">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">{content.how.kicker}</p>
            <h2>{content.how.headline}</h2>
          </div>
          <ol className="jibo-steps" data-reveal>
            {content.how.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <JiboMap content={content.how} />
        </div>
      </section>

      <section className="jibo-section" data-theme-zone="light">
        <div className="section-inner">
          <h2 data-reveal>{content.partsHeadline}</h2>
          <dl className="jibo-parts">
            {content.parts.map((part) => (
              <div key={part.title} data-reveal>
                <dt>
                  {part.title}
                  <span>{part.tech}</span>
                </dt>
                <dd>{part.text}</dd>
              </div>
            ))}
          </dl>
          <p className="jibo-disclaimer">{content.disclaimer}</p>
        </div>
      </section>
    </div>
  );
}
