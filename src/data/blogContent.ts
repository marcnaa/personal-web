import type { Language } from "./siteContent";

type BlogContent = {
  kicker: string;
  headline: string;
  /** On the home page. */
  latestHeadline: string;
  seeAllLabel: string;
  draftLabel: string;
  shareLabel: string;
  commentLabel: string;
  copyLabel: string;
  copiedLabel: string;
};

export const blogContent: Record<Language, BlogContent> = {
  en: {
    kicker: "Blog",
    headline: "My blog :)",
    latestHeadline: "Latest posts.",
    seeAllLabel: "See all the posts",
    draftLabel: "Draft",
    shareLabel: "Share on LinkedIn",
    commentLabel: "Comment on LinkedIn",
    copyLabel: "Copy link",
    copiedLabel: "Link copied",
  },
  es: {
    kicker: "Blog",
    headline: "Mi blog :)",
    latestHeadline: "Lo último que he escrito.",
    seeAllLabel: "Ver todos los posts",
    draftLabel: "Borrador",
    shareLabel: "Compartir en LinkedIn",
    commentLabel: "Comentar en LinkedIn",
    copyLabel: "Copiar enlace",
    copiedLabel: "Enlace copiado",
  },
  ca: {
    kicker: "Blog",
    headline: "El meu blog :)",
    latestHeadline: "L’últim que he escrit.",
    seeAllLabel: "Veure tots els posts",
    draftLabel: "Esborrany",
    shareLabel: "Compartir a LinkedIn",
    commentLabel: "Comentar a LinkedIn",
    copyLabel: "Copiar l’enllaç",
    copiedLabel: "Enllaç copiat",
  },
};
