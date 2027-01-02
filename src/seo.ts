import type { Language } from "./data/siteContent";
import { getVersions, listPosts, type PostMeta } from "./posts";
import { getPagePath, getPostPath, type PageId } from "./routes";

/** The host that answers: the bare domain redirects here, so everything has to name this one. */
export const SITE_URL = "https://www.marcnoguera.dev";

/** When each page last changed in a way worth telling search engines. */
const updated: Record<PageId, string> = {
  home: "2027-01-02",
  about: "2027-01-02",
  story: "2026-12-30",
  jibo: "2027-01-01",
  uses: "2026-12-30",
  blog: "2027-01-01",
  music: "2026-12-30",
  privacy: "2027-01-02",
};

/** For people who need it, not for whoever is searching. */
const unlisted: PageId[] = ["privacy"];

const PORTRAIT = `${SITE_URL}/profile-real.jpg`;
const CARD = `${SITE_URL}/og-card.png`;

const ogLocales: Record<Language, string> = { en: "en_US", es: "es_ES", ca: "ca_ES" };
const languages: Language[] = ["en", "es", "ca"];

/** Short names, for the breadcrumbs and the links at the foot of each page. */
export const pageNames: Record<Language, Record<PageId, string>> = {
  en: { home: "Marc Noguera", about: "About me", story: "My story", jibo: "Jibo Harness", uses: "Uses", blog: "Blog", music: "Music", privacy: "Privacy and cookies" },
  es: { home: "Marc Noguera", about: "Sobre mí", story: "Mi historia", jibo: "Jibo Harness", uses: "Mi setup", blog: "Blog", music: "Música", privacy: "Privacidad y cookies" },
  ca: { home: "Marc Noguera", about: "Sobre mi", story: "La meva història", jibo: "Jibo Harness", uses: "El meu setup", blog: "Blog", music: "Música", privacy: "Privacitat i galetes" },
};

const meta: Record<Language, Record<PageId, { title: string; description: string }>> = {
  en: {
    home: {
      title: "Marc Noguera — Software Engineer, AI Agents & Robotics",
      description:
        "Marc Noguera is a software engineer from Igualada, near Barcelona. He works on Computer Buddy at Nemeda and makes Jibo Harness, new software for the Jibo robot.",
    },
    about: {
      title: "Who is Marc Noguera: software engineer, AI agents and robots",
      description:
        "Marc Noguera is a software engineer at Nemeda, from Igualada (Barcelona). What he works on: Computer Buddy, Jibo Harness, a TTS for a 2014 chip and local AI models.",
    },
    story: {
      title: "My story — Marc Noguera, software engineer",
      description:
        "Marc Noguera opened his first computer at nine, met the robot Jibo at ten and started working as a programmer at 16. Dates, photos and what came next.",
    },
    jibo: {
      title: "Jibo Harness: new software for the Jibo robot — Marc Noguera",
      description:
        "How Marc Noguera gets a Jibo robot working again: software on the robot, an iPhone app, a server and a 13.7-million-parameter voice made for its processor.",
    },
    uses: {
      title: "Uses: hardware and tools — Marc Noguera",
      description:
        "The computers, headphones, phones and software Marc Noguera uses to program, run AI models locally and work on robots.",
    },
    blog: {
      title: "Marc Noguera’s blog",
      description:
        "Posts by Marc Noguera about what he builds, such as Jibo Harness and the voice of his Jibo.",
    },
    music: {
      title: "Music: albums I listen to — Marc Noguera",
      description:
        "Marc Noguera’s record shelf: Olivia Rodrigo, Taylor Swift, Sabrina Carpenter, Conan Gray, Lady Gaga, Ariana Grande and more, with a link to each album.",
    },
    privacy: {
      title: "Privacy and cookies — Marc Noguera",
      description: "What data marcnoguera.dev uses, what for and what your rights are.",
    },
  },
  es: {
    home: {
      title: "Marc Noguera — Software engineer, agentes de IA y robótica",
      description:
        "Marc Noguera es software engineer, de Igualada (Barcelona). Trabaja en Computer Buddy, en Nemeda, y hace Jibo Harness, software nuevo para el robot Jibo.",
    },
    about: {
      title: "Quién es Marc Noguera: software engineer, agentes de IA y robots",
      description:
        "Marc Noguera es software engineer en Nemeda, de Igualada (Barcelona). En qué trabaja: Computer Buddy, Jibo Harness, un TTS para un chip de 2014 y modelos de IA en local.",
    },
    story: {
      title: "Mi historia — Marc Noguera, software engineer",
      description:
        "Marc Noguera abrió su primer ordenador a los nueve años, conoció al robot Jibo a los diez y empezó a trabajar de programador a los 16.",
    },
    jibo: {
      title: "Jibo Harness: software nuevo para el robot Jibo — Marc Noguera",
      description:
        "Cómo Marc Noguera hace que un robot Jibo vuelva a funcionar: software, app para iPhone, servidor y una voz de 13,7 millones de parámetros.",
    },
    uses: {
      title: "Mi setup: hardware y herramientas — Marc Noguera",
      description:
        "Los ordenadores, auriculares, móviles y programas que usa Marc Noguera para programar, ejecutar modelos de IA en local y trabajar con robots.",
    },
    blog: {
      title: "Blog de Marc Noguera",
      description:
        "Los posts de Marc Noguera sobre lo que construye, como Jibo Harness y la voz de su Jibo.",
    },
    music: {
      title: "Música: los discos que escucho — Marc Noguera",
      description:
        "La estantería de discos de Marc Noguera: Olivia Rodrigo, Taylor Swift, Sabrina Carpenter, Conan Gray, Lady Gaga, Ariana Grande y más, con enlace a cada álbum.",
    },
    privacy: {
      title: "Privacidad y cookies — Marc Noguera",
      description: "Qué datos usa marcnoguera.dev, para qué y qué derechos tienes.",
    },
  },
  ca: {
    home: {
      title: "Marc Noguera — Enginyer de software, agents d’IA i robòtica",
      description:
        "En Marc Noguera és enginyer de software, d’Igualada. Treballa en Computer Buddy, a Nemeda, i fa Jibo Harness, programari nou per al robot Jibo.",
    },
    about: {
      title: "Qui és en Marc Noguera: enginyer de software, agents d’IA i robots",
      description:
        "En Marc Noguera és enginyer de software a Nemeda, d’Igualada. En què treballa: Computer Buddy, Jibo Harness, un TTS per a un xip del 2014 i models d’IA en local.",
    },
    story: {
      title: "La meva història — Marc Noguera, enginyer de software",
      description:
        "En Marc Noguera va obrir el seu primer ordinador als nou anys, va conèixer el robot Jibo als deu i va començar a treballar de programador als 16.",
    },
    jibo: {
      title: "Jibo Harness: programari nou per al robot Jibo — Marc Noguera",
      description:
        "Com en Marc Noguera fa que un robot Jibo torni a funcionar: programari, app per a iPhone, servidor i una veu de 13,7 milions de paràmetres.",
    },
    uses: {
      title: "El meu setup: maquinari i eines — Marc Noguera",
      description:
        "Els ordinadors, auriculars, mòbils i programes que fa servir en Marc Noguera per programar, executar models d’IA en local i treballar amb robots.",
    },
    blog: {
      title: "Blog d’en Marc Noguera",
      description:
        "Els posts d’en Marc Noguera sobre el que construeix, com Jibo Harness i la veu del seu Jibo.",
    },
    music: {
      title: "Música: els discos que escolto — Marc Noguera",
      description:
        "La prestatgeria de discos d’en Marc Noguera: Olivia Rodrigo, Taylor Swift, Sabrina Carpenter, Conan Gray, Lady Gaga, Ariana Grande i més, amb enllaç a cada àlbum.",
    },
    privacy: {
      title: "Privacitat i galetes — Marc Noguera",
      description: "Quines dades fa servir marcnoguera.dev, per a què i quins drets tens.",
    },
  },
};

export const notFoundContent: Record<Language, { title: string; body: string }> = {
  en: { title: "This page doesn’t exist", body: "The address may have changed. These are the pages there are:" },
  es: { title: "Esta página no existe", body: "Puede que la dirección haya cambiado. Estas son las páginas que hay:" },
  ca: { title: "Aquesta pàgina no existeix", body: "Potser l’adreça ha canviat. Aquestes són les pàgines que hi ha:" },
};

type HeadTag =
  | { tag: "meta" | "link"; attributes: Record<string, string> }
  | { tag: "script"; attributes: Record<string, string>; text: string };

type Head = { title: string; tags: HeadTag[] };

/** What a page or a post tells about itself, in one shape. */
type Target = { url: string; title: string; description: string; image: string; languages: Language[] };

export const getFeedPath = (language: Language) => `${getPagePath(language, "blog")}/feed.xml`;

export const getCardPath = ({ slug, language }: PostMeta) => `/blog/${slug}/card-${language}.png`;

const urlOfPost = ({ language, slug }: PostMeta) => `${SITE_URL}${getPostPath(language, slug)}`;

function getTarget(language: Language, page: PageId, post: PostMeta | null): Target {
  return post
    ? {
        url: urlOfPost(post),
        title: post.title,
        description: post.description,
        image: `${SITE_URL}${getCardPath(post)}`,
        languages: languages.filter((code) => getVersions(post.slug).some((version) => version.language === code)),
      }
    : { url: urlOf(language, page), ...meta[language][page], image: CARD, languages };
}

const urlOf = (language: Language, page: PageId) => `${SITE_URL}${getPagePath(language, page)}`;

const pageTypes: Record<PageId, string> = {
  home: "ProfilePage",
  about: "AboutPage",
  story: "AboutPage",
  jibo: "WebPage",
  uses: "WebPage",
  blog: "Blog",
  music: "CollectionPage",
  privacy: "WebPage",
};

/** What the page is about, for search engines: https://schema.org */
function getStructuredData(language: Language, page: PageId, post: PostMeta | null) {
  const { url, title, description, image } = getTarget(language, page, post);
  const person = { "@id": `${SITE_URL}/#person` };

  const graph: object[] = [
    {
      "@type": "Person",
      ...person,
      name: "Marc Noguera",
      alternateName: "Marc Noguera Antelo",
      givenName: "Marc",
      familyName: "Noguera Antelo",
      url: `${SITE_URL}/`,
      image: PORTRAIT,
      description: meta[language].home.description,
      jobTitle: "Software Engineer",
      worksFor: { "@type": "Organization", name: "Nemeda", url: "https://nemeda.io" },
      birthDate: "2007-10-29",
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Igualada",
          addressRegion: "Catalonia",
          addressCountry: "ES",
        },
      },
      knowsAbout: [
        "AI agents",
        "Computer use",
        "Local LLM inference",
        "Text-to-speech",
        "Robotics",
        "Swift",
        "React",
        "TypeScript",
        "Python",
        "Go",
      ],
      knowsLanguage: ["ca", "es", "en"],
      sameAs: [
        "https://www.linkedin.com/in/marc-noguera-antelo/",
        "https://github.com/marcnaa",
        "https://www.instagram.com/maaarcna/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Marc Noguera",
      alternateName: "marcnoguera.dev",
      inLanguage: languages,
      publisher: person,
    },
    post
      ? {
          "@type": "BlogPosting",
          "@id": `${url}#page`,
          url,
          mainEntityOfPage: url,
          headline: title,
          description,
          image,
          inLanguage: language,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          author: person,
          publisher: person,
          isPartOf: { "@id": `${urlOf(language, "blog")}#page` },
          breadcrumb: { "@id": `${url}#breadcrumb` },
        }
      : {
      "@type": pageTypes[page],
      "@id": `${url}#page`,
      url,
      name: title,
      description,
      inLanguage: language,
      dateModified: updated[page],
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: person,
      ...(page === "home" || page === "about" || page === "story" ? { mainEntity: person } : {}),
      ...(page === "jibo" ? { mainEntity: { "@id": `${SITE_URL}/#jibo-harness` } } : {}),
      ...(page === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      ...(page === "blog"
        ? { blogPost: listPosts(language).map((item) => ({ "@id": `${urlOfPost(item)}#page`, headline: item.title })) }
        : {}),
    },
  ];

  if (page === "jibo") {
    graph.push({
      "@type": "CreativeWork",
      "@id": `${SITE_URL}/#jibo-harness`,
      name: "Jibo Harness",
      description,
      url,
      image: `${SITE_URL}/jibo.jpeg`,
      creator: person,
      about: { "@type": "Thing", name: "Jibo, the social robot" },
    });
  }
  if (page !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        ...(["home", page] as PageId[]).map((id) => ({ name: pageNames[language][id], item: urlOf(language, id) })),
        ...(post ? [{ name: title, item: url }] : []),
      ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

const metaTag = (key: "name" | "property", name: string, content: string): HeadTag => ({
  tag: "meta",
  attributes: { [key]: name, content },
});

/** `page` is null for an address that does not exist. */
export function getPageHead(language: Language, page: PageId | null, post: PostMeta | null = null): Head {
  if (page === null) {
    return {
      title: `${notFoundContent[language].title} — Marc Noguera`,
      tags: [metaTag("name", "robots", "noindex")],
    };
  }

  const { url, title, description, image, languages: written } = getTarget(language, page, post);
  const alternate = (hreflang: string, target: Language): HeadTag => ({
    tag: "link",
    attributes: {
      rel: "alternate",
      hreflang,
      href: post ? `${SITE_URL}${getPostPath(target, post.slug)}` : urlOf(target, page),
    },
  });

  return {
    title: post ? `${title} — Marc Noguera` : title,
    tags: [
      metaTag("name", "description", description),
      metaTag("name", "author", "Marc Noguera"),
      metaTag(
        "name",
        "robots",
        unlisted.includes(page)
          ? "noindex, follow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      ),
      { tag: "link", attributes: { rel: "canonical", href: url } },
      alternate("x-default", written[0]),
      ...written.map((code) => alternate(code, code)),
      {
        tag: "link",
        attributes: {
          rel: "alternate",
          type: "application/rss+xml",
          title: meta[language].blog.title,
          href: `${SITE_URL}${getFeedPath(language)}`,
        },
      },
      metaTag("property", "og:type", page === "home" ? "profile" : "article"),
      ...(page === "home"
        ? [
            metaTag("property", "profile:first_name", "Marc"),
            metaTag("property", "profile:last_name", "Noguera"),
            metaTag("property", "profile:username", "marcnaa"),
          ]
        : []),
      ...(post
        ? [
            metaTag("property", "article:published_time", post.date),
            metaTag("property", "article:modified_time", post.updated ?? post.date),
          ]
        : []),
      metaTag("property", "og:site_name", "Marc Noguera"),
      metaTag("property", "og:title", title),
      metaTag("property", "og:description", description),
      metaTag("property", "og:url", url),
      metaTag("property", "og:image", image),
      metaTag("property", "og:image:width", "1200"),
      metaTag("property", "og:image:height", "630"),
      metaTag("property", "og:image:alt", post ? title : "Marc Noguera, software engineer"),
      metaTag("property", "og:locale", ogLocales[language]),
      ...written
        .filter((code) => code !== language)
        .map((code) => metaTag("property", "og:locale:alternate", ogLocales[code])),
      metaTag("name", "twitter:card", "summary_large_image"),
      {
        tag: "script",
        attributes: { type: "application/ld+json" },
        // A "<" could close the script tag.
        text: JSON.stringify(getStructuredData(language, page, post)).replaceAll("<", "\\u003c"),
      },
    ],
  };
}

/** Keeps <head> in step with client-side navigation. */
export function applyPageHead(language: Language, page: PageId | null, post: PostMeta | null) {
  const { title, tags } = getPageHead(language, page, post);
  document.documentElement.lang = language;
  document.title = title;
  document.head.querySelectorAll("[data-page-head]").forEach((element) => element.remove());
  for (const head of tags) {
    const element = document.createElement(head.tag);
    Object.entries(head.attributes).forEach(([name, value]) => element.setAttribute(name, value));
    element.dataset.pageHead = "";
    if (head.tag === "script") {
      element.textContent = head.text;
    }
    document.head.append(element);
  }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The same tags as a string, for the prerender step. */
export function renderPageHead(language: Language, page: PageId | null, post: PostMeta | null = null) {
  const { title, tags } = getPageHead(language, page, post);
  return [
    `<title>${escapeHtml(title)}</title>`,
    ...(page === "home" ? ['<link rel="preload" as="image" href="/marc-noguera.webp" fetchpriority="high" />'] : []),
    ...tags.map((head) => {
      const list = Object.entries(head.attributes).map(([name, value]) => `${name}="${escapeHtml(value)}"`);
      const open = `<${head.tag} ${list.join(" ")} data-page-head`;
      return head.tag === "script" ? `${open}>${head.text}</script>` : `${open} />`;
    }),
  ].join("\n    ");
}

/** Pictures worth finding in an image search. */
const sitemapImages: Partial<Record<PageId, string[]>> = {
  home: ["/marc-noguera.webp"],
  about: ["/marc-noguera.webp"],
  story: [
    "/timeline-opening-computer.webp",
    "/timeline-jibo-nao.webp",
    "/timeline-arduino-kit.webp",
    "/timeline-first-work.webp",
    "/timeline-mwc-2026.webp",
  ],
  jibo: ["/jibo.jpeg", "/timeline-jibo-nao.webp"],
};

type SitemapEntry = { paths: [Language, string][]; updated: string; images: string[] };

export function renderSitemap(pages: PageId[], posts: PostMeta[]) {
  const entries: SitemapEntry[] = [
    ...pages.filter((page) => !unlisted.includes(page)).map((page) => ({
      paths: languages.map((code): [Language, string] => [code, getPagePath(code, page)]),
      updated: page === "blog" && posts[0] && posts[0].date > updated.blog ? posts[0].date : updated[page],
      images: sitemapImages[page] ?? [],
    })),
    ...[...new Set(posts.map(({ slug }) => slug))].map((slug) => {
      const versions = languages.flatMap((code) => getVersions(slug).filter(({ language }) => language === code));
      return {
        paths: versions.map(({ language }): [Language, string] => [language, getPostPath(language, slug)]),
        updated: versions[0].updated ?? versions[0].date,
        images: versions[0].cover ? [versions[0].cover] : [],
      };
    }),
  ];

  const urls = entries.flatMap(({ paths, updated, images }) =>
    paths.map(([, path]) =>
      [
        "  <url>",
        `    <loc>${SITE_URL}${path}</loc>`,
        `    <lastmod>${updated}</lastmod>`,
        ...[["x-default", paths[0][1]], ...paths].map(
          ([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${href}" />`,
        ),
        ...images.map((image) => `    <image:image><image:loc>${SITE_URL}${image}</image:loc></image:image>`),
        "  </url>",
      ].join("\n"),
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;
}

/** For readers of feeds, and another way for search engines to find a new post. */
export function renderFeed(language: Language) {
  const { title, description } = meta[language].blog;
  const items = listPosts(language).map((post) =>
    [
      "  <item>",
      `    <title>${escapeHtml(post.title)}</title>`,
      `    <link>${urlOfPost(post)}</link>`,
      `    <guid>${urlOfPost(post)}</guid>`,
      `    <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
      `    <description>${escapeHtml(post.description)}</description>`,
      "  </item>",
    ].join("\n"),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeHtml(title)}</title>
  <link>${urlOf(language, "blog")}</link>
  <description>${escapeHtml(description)}</description>
  <language>${language}</language>
  <atom:link href="${SITE_URL}${getFeedPath(language)}" rel="self" type="application/rss+xml" />
${items.join("\n")}
</channel>
</rss>
`;
}

/** The site in plain text for AI assistants: https://llmstxt.org */
export function renderLlms(pages: PageId[]) {
  const link = (name: string, url: string, about: string) => `- [${name}](${url}): ${about}`;
  return `# Marc Noguera

> ${meta.en.about.description}

Also in Spanish (${urlOf("es", "home")}) and Catalan (${urlOf("ca", "home")}).

## Pages

${pages
  .filter((page) => !unlisted.includes(page))
  .map((page) => link(pageNames.en[page], urlOf("en", page), meta.en[page].description))
  .join("\n")}

## Posts

${listPosts("en")
  .map((post) => link(post.title, urlOfPost(post), post.description))
  .join("\n")}
`;
}
