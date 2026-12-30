import type { CSSProperties } from "react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { latestRecordId } from "../data/sectionContent";
import type { AlbumEntry, MusicAlbum, MusicArtist, SiteContent } from "../data/siteContent";
import { AlbumCover } from "./AlbumCover";
import { FallenAlbums } from "./FallenAlbums";

type MusicSectionProps = {
  content: SiteContent["music"];
  latestRecordLabel: string;
};

function getSpotifyEmbedUrl(albumId: string) {
  return `https://open.spotify.com/embed/album/${albumId}?utm_source=generator`;
}

function getAlbumStyle(album: MusicAlbum) {
  return {
    "--vinyl-color": album.vinylColor,
    "--vinyl-accent": album.vinylAccent,
    "--cover-color": album.coverColor,
    "--cover-accent": album.coverAccent,
  } as CSSProperties;
}

function formatAlbumLabel(template: string, { album, artist }: AlbumEntry) {
  return template.replace("{album}", album.title).replace("{artist}", artist.name);
}

function ArtistLogo({ artist }: { artist: MusicArtist }) {
  const [hasLogo, setHasLogo] = useState(Boolean(artist.logoImage));

  return (
    <div className="artist-logo">
      {hasLogo ? (
        <img alt={artist.name} decoding="async" loading="lazy" onError={() => setHasLogo(false)} src={artist.logoImage} />
      ) : (
        <span>{artist.name}</span>
      )}
    </div>
  );
}

function AlbumCard({
  album,
  artist,
  labelTemplate,
  onSelect,
}: {
  album: AlbumEntry["album"];
  artist: AlbumEntry["artist"];
  labelTemplate: string;
  onSelect: (originRect: DOMRect | null) => void;
}) {
  const coverRef = useRef<HTMLSpanElement>(null);

  return (
    <article className="album-card" style={getAlbumStyle(album)}>
      <button
        aria-haspopup="dialog"
        aria-label={formatAlbumLabel(labelTemplate, { album, artist })}
        className="album-card__button"
        onClick={() => onSelect(coverRef.current?.getBoundingClientRect() ?? null)}
        type="button"
      >
        <span className="album-card__art">
          <span className="album-card__vinyl" aria-hidden="true">
            <span />
          </span>
          <span className="album-card__cover" ref={coverRef}>
            <AlbumCover album={album} artistName={artist.name} />
          </span>
        </span>
        <span className="album-card__meta">
          <span>{album.title}</span>
          <small>{album.year}</small>
        </span>
      </button>
    </article>
  );
}

export function MusicSection({ content, latestRecordLabel }: MusicSectionProps) {
  const albumEntries = useMemo<AlbumEntry[]>(
    () => [
      ...content.artists.flatMap((artist) => artist.albums.map((album) => ({ artist, album }))),
      ...content.more.albums,
    ],
    [content.artists, content.more.albums],
  );
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);
  const originRef = useRef<DOMRect | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeEntry = albumEntries.find(({ album }) => album.id === activeAlbumId);

  const latestEntry = albumEntries.find(({ album }) => album.id === latestRecordId);

  const openAlbum = (id: string, originRect: DOMRect | null) => {
    originRef.current = originRect;
    setActiveAlbumId(id);
  };

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const origin = originRef.current;
    if (!panel) {
      return;
    }

    if (!origin) {
      panel.style.removeProperty("--origin-x");
      panel.style.removeProperty("--origin-y");
      panel.style.removeProperty("--origin-scale");
      return;
    }

    const panelRect = panel.getBoundingClientRect();
    const scale = origin.width / panelRect.width;
    const dx = origin.left + origin.width / 2 - (panelRect.left + panelRect.width / 2);
    const dy = origin.top + origin.height / 2 - (panelRect.top + panelRect.height / 2);

    panel.style.setProperty("--origin-x", `${dx}px`);
    panel.style.setProperty("--origin-y", `${dy}px`);
    panel.style.setProperty("--origin-scale", `${scale}`);
  }, [activeAlbumId]);

  useEffect(() => {
    if (!activeAlbumId) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveAlbumId(null);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeAlbumId]);

  if (!albumEntries.length) {
    return null;
  }

  return (
    <section className="music-section" id="music" data-theme-zone="light">
      <div className="section-inner">
        <div className="music-intro" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <div>
            <h1>{content.headline}</h1>
            <p>{content.body}</p>
          </div>
        </div>

        {latestEntry ? (
          <section className="latest-record" data-reveal>
            <p className="handwritten">{latestRecordLabel}</p>
            <AlbumCard
              album={latestEntry.album}
              artist={latestEntry.artist}
              labelTemplate={content.openAlbumLabel}
              onSelect={(originRect) => openAlbum(latestEntry.album.id, originRect)}
            />
          </section>
        ) : null}

        <div className="music-shelves" aria-label={content.kicker}>
          {content.artists.map((artist) => (
            <section className="artist-shelf" key={artist.id} data-reveal>
              <div className="artist-shelf__label">
                <ArtistLogo artist={artist} />
              </div>

              <div className="album-row">
                {artist.albums.map((album) => (
                  <AlbumCard
                    album={album}
                    artist={artist}
                    key={album.id}
                    labelTemplate={content.openAlbumLabel}
                    onSelect={(originRect) => openAlbum(album.id, originRect)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <FallenAlbums
          content={content.more}
          getLabel={(entry) => formatAlbumLabel(content.openAlbumLabel, entry)}
          onSelect={openAlbum}
        />

        {activeEntry ? (
          <div
            className="music-popover"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setActiveAlbumId(null);
              }
            }}
          >
            <div
              aria-label={`${activeEntry.album.title} Spotify preview`}
              aria-modal="true"
              className="music-popover__panel"
              ref={panelRef}
              role="dialog"
              style={getAlbumStyle(activeEntry.album)}
            >
              <button
                aria-label={content.closeAlbumLabel}
                className="music-popover__close"
                onClick={() => setActiveAlbumId(null)}
                type="button"
              >
                <span aria-hidden="true" />
              </button>
              <div className="music-popover__flip">
                <div className="music-popover__face music-popover__face--cover" aria-hidden="true">
                  <AlbumCover album={activeEntry.album} artistName={activeEntry.artist.name} />
                </div>
                <div className="music-popover__face music-popover__face--content">
                  <iframe
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    src={getSpotifyEmbedUrl(activeEntry.album.spotifyAlbumId)}
                    title={`${activeEntry.album.title} Spotify album preview`}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
