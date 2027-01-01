import type { Language } from "../data/siteContent";
import { toolsMapContent } from "../data/toolsMapContent";
import { MapArrow } from "./JiboMap";

/** What happens between a sentence and the answer, and which tools the model can call. */
export function ToolsMap({ language }: { language: Language }) {
  const content = toolsMapContent[language];

  return (
    <div className="tools-map" role="group" aria-label={content.label} data-reveal>
      <div className="jibo-map__box tools-map__heard">
        <strong>{content.heard.title}</strong>
        <span>{content.heard.text}</span>
      </div>
      <div className="tools-map__link tools-map__link--heard">
        <MapArrow isOneWay />
      </div>
      <div className="jibo-map__box tools-map__fixed">
        <strong>{content.fixed.title}</strong>
        <span>{content.fixed.text}</span>
      </div>
      <div className="tools-map__link tools-map__link--no">
        <span className="handwritten">{content.no}</span>
        <MapArrow isOneWay />
      </div>
      <div className="tools-map__link tools-map__link--yes">
        <MapArrow isOneWay />
        <span className="handwritten">{content.yes}</span>
      </div>
      <div className="jibo-map__box tools-map__model">
        <strong>{content.model.title}</strong>
        <span>{content.model.text}</span>
      </div>
      <div className="tools-map__link tools-map__link--calls">
        <MapArrow />
        <span className="handwritten">{content.calls}</span>
      </div>
      <div className="jibo-map__box jibo-map__robot tools-map__tools">
        <p className="handwritten">{content.toolsLabel}</p>
        <ul>
          {content.tools.map((tool) => (
            <li key={tool.title}>
              <strong>{tool.title}</strong>
              <span>{tool.text}</span>
              <p>
                {tool.names.map((name) => (
                  <code key={name}>{name}</code>
                ))}
              </p>
              <em>{tool.then}</em>
            </li>
          ))}
        </ul>
      </div>
      <div className="tools-map__link tools-map__link--voice">
        <MapArrow isOneWay />
      </div>
      <div className="jibo-map__box tools-map__voice">
        <strong>{content.voice.title}</strong>
        <span>{content.voice.text}</span>
      </div>
    </div>
  );
}
