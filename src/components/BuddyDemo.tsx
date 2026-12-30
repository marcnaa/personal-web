import { buddyDemo, type SectionContent } from "../data/sectionContent";

type BuddyDemoProps = {
  content: SectionContent["building"];
};

const rows = [176, 214, 252, 290];

/** The recording if there is one; otherwise a drawing of Buddy filling in a spreadsheet. */
export function BuddyDemo({ content }: BuddyDemoProps) {
  if (buddyDemo) {
    return (
      <video
        className="buddy-demo__video"
        src={buddyDemo.src}
        poster={buddyDemo.poster}
        aria-label={content.demoLabel}
        controls
        muted
        playsInline
        preload="metadata"
      />
    );
  }

  return (
    <figure className="buddy-demo">
      <figcaption className="buddy-demo__task">{content.task}</figcaption>
      <svg className="buddy-demo__drawing" viewBox="0 0 960 420" role="img" aria-label={content.demoLabel}>
        {/* The invoice */}
        <path d="M70 52C166 46 262 47 356 53C360 158 359 264 354 368C260 374 166 374 72 368C65 263 64 157 70 52Z" />
        <path d="M71 86C166 81 262 82 357 87M92 69h1M112 68h1M132 69h1" />
        <path d="M104 116C138 112 172 113 204 117M104 138C128 135 150 136 170 139" />
        {rows.map((y) => (
          <path key={y} d={`M104 ${y}C146 ${y - 4} 188 ${y - 3} 228 ${y + 1}M282 ${y}C296 ${y - 3} 310 ${y - 2} 322 ${y + 1}`} />
        ))}
        <path d="M104 318C178 314 252 314 324 319M262 342C282 338 304 339 324 343" />

        {/* The spreadsheet */}
        <path d="M452 34C598 27 744 28 888 35C893 150 892 268 886 384C742 391 598 391 455 384C447 268 446 150 452 34Z" />
        <path d="M453 70C598 64 744 65 890 71M474 52h1M494 51h1M514 52h1" />
        <path d="M454 118C598 113 744 114 890 119M455 156C598 151 744 152 890 157M455 194C598 189 744 190 890 195M455 232C598 227 744 228 890 233M455 270C598 265 744 266 890 271M455 308C598 303 744 304 890 309M455 346C598 341 744 342 890 347" className="buddy-demo__grid" />
        <path d="M520 70C517 175 517 281 520 386M700 69C697 175 697 281 700 387" className="buddy-demo__grid" />

        {/* What Buddy writes, row by row */}
        {rows.map((y, index) => (
          <path
            className={`buddy-demo__entry buddy-demo__entry--${index + 1}`}
            key={y}
            pathLength="1"
            d={`M544 ${y}C586 ${y - 5} 628 ${y + 3} 670 ${y - 1}M726 ${y}C756 ${y - 4} 788 ${y + 3} 820 ${y - 1}`}
          />
        ))}
        <path className="buddy-demo__check" pathLength="1" d="M782 328L798 344L836 306" />

        <g className="buddy-demo__cursor">
          <path d="M0 0L0 34L9 26L16 41L23 38L16 23L28 22Z" />
        </g>
      </svg>
      <span className="buddy-demo__done" aria-hidden="true">
        {content.done}
      </span>
    </figure>
  );
}
