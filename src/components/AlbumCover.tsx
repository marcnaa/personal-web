import { useState } from "react";
import type { MusicAlbum } from "../data/siteContent";

export function AlbumCover({ album, artistName }: { album: MusicAlbum; artistName: string }) {
  const [hasCover, setHasCover] = useState(Boolean(album.coverImage));

  if (hasCover) {
    return (
      <img
        alt={`${album.title} album cover`}
        decoding="async"
        draggable={false}
        loading="lazy"
        onError={() => setHasCover(false)}
        src={album.coverImage}
      />
    );
  }

  return (
    <span className="album-cover-fallback" aria-hidden="true">
      <span>{artistName}</span>
      <strong>{album.title}</strong>
    </span>
  );
}
