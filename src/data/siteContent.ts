import type { PageId } from "../routes";
import type { SketchName } from "./sectionContent";

export type Language = "en" | "es" | "ca";

export type TimelineMoment = {
  ageLabel?: string;
  /** Omitted for the open-ended last chapter. */
  dateLabel?: string;
  title: string;
  /** Omitted for the open-ended last chapter. */
  note?: string;
  /** Drawn when there is no `image` yet. */
  sketch?: SketchName;
  image?: string;
  imagePosition?: string;
  link?: string;
  linkLabel?: string;
  /** Internal page to link to, instead of `link`. */
  page?: PageId;
  /** Part of the selection shown on the home page. */
  onHome?: boolean;
  /** The full story turns dark from this chapter on. */
  startsDark?: boolean;
};

export type MusicAlbum = {
  id: string;
  title: string;
  year: string;
  coverImage: string;
  spotifyAlbumId: string;
  vinylColor: string;
  vinylAccent: string;
  coverColor: string;
  coverAccent: string;
};

export type MusicArtist = {
  id: string;
  name: string;
  logoImage: string;
  albums: MusicAlbum[];
};

export type AlbumEntry = {
  artist: Pick<MusicArtist, "name">;
  album: MusicAlbum;
};

export type SiteContent = {
  languageLabel: string;
  socialAriaLabel: string;
  nav: {
    ariaLabel: string;
    home: string;
    story: string;
    projects: string;
    music: string;
    contact: string;
    backToTop: string;
  };
  meta: string[];
  hero: {
    kicker: string;
    ledePrefix: string;
    ledeMark: string;
    ledeSuffix: string;
    intro: string;
    storyAction: string;
    buildingAction: string;
    contactAction: string;
    flipAriaLabel: string;
    aiAlt: string;
    aiNoteTitle: string;
    aiNoteText: string;
  };
  timeline: {
    kicker: string;
    headline: string;
    seeFullLabel: string;
    moments: TimelineMoment[];
  };
  projects: {
    kicker: string;
    headline: string;
    items: Array<{
      tag: string;
      name: string;
      role: string;
      text: string;
      stack: string[];
      image: string;
      /** The image is a logo, so it is not cropped to fill the card. */
      isLogo?: boolean;
      link?: string;
      /** Internal page to link to, instead of `link`. */
      page?: PageId;
      linkLabel: string;
    }>;
  };
  music: {
    kicker: string;
    headline: string;
    body: string;
    openAlbumLabel: string;
    closeAlbumLabel: string;
    seeAllLabel: string;
    artists: MusicArtist[];
    /** Albums without a shelf, in a pile on the floor. */
    more: {
      title: string;
      dropLabel: string;
      albums: AlbumEntry[];
    };
  };
  contact: {
    kicker: string;
    headline: string;
    body: string;
  };
  game: {
    headline: string;
    body: string;
    playLabel: string;
    canvasLabel: string;
    controls: { pointer: string; touch: string };
    hints: { bubble: string; storm: string };
    scoreLabel: string;
    bestLabel: string;
    pauseLabel: string;
    pausedTitle: string;
    resumeLabel: string;
    leaveLabel: string;
    gameOverTitle: string;
    newBestLabel: string;
    heightLabel: string;
    cloversLabel: string;
    retryLabel: string;
  };
};

export const languageOptions: Array<{ code: Language; label: string; name: string }> = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
  { code: "ca", label: "CA", name: "Català" },
];

const sharedTimelineMedia = {
  computer: {
    image: "/timeline-opening-computer.webp",
    imagePosition: "center 45%",
  },
  apple: {
    image: "/timeline-apple-store.webp",
    imagePosition: "center 50%",
  },
  arduino: {
    image: "/timeline-arduino-kit.webp",
    imagePosition: "center 42%",
  },
  robots: {
    image: "/timeline-jibo-nao.webp",
    imagePosition: "center 40%",
  },
  firstWork: {
    image: "/timeline-first-work.webp",
    imagePosition: "center 50%",
  },
  mwc: {
    image: "/timeline-mwc-2026.webp",
    imagePosition: "center 42%",
  },
} satisfies Record<string, Pick<TimelineMoment, "image" | "imagePosition">>;

const sharedMusicArtists: MusicArtist[] = [
  {
    id: "conan-gray",
    name: "Conan Gray",
    logoImage: "/logo names/Conan_Gray_-_Wishbone_Logo.webp",
    albums: [
      {
        id: "wishbone",
        title: "Wishbone",
        year: "2025",
        coverImage: "/albums/wishbone.jpg",
        spotifyAlbumId: "1Q0kTJx8DrQd8RJW9L7eIN",
        vinylColor: "#141414",
        vinylAccent: "#3a3a3a",
        coverColor: "#141414",
        coverAccent: "#d48362",
      },
      {
        id: "found-heaven",
        title: "Found Heaven",
        year: "2024",
        coverImage: "/albums/found heaven.jpg",
        spotifyAlbumId: "39gMxRpFKgIVvw3krIIam5",
        vinylColor: "#f5ec00",
        vinylAccent: "#2c7d8d",
        coverColor: "#f2e600",
        coverAccent: "#2f8ca1",
      },
    ],
  },
  {
    id: "taylor-swift",
    name: "Taylor Swift",
    logoImage: "/logo names/Taylor-Swift-Logo-2021.png",
    albums: [
      {
        id: "reputation",
        title: "reputation",
        year: "2017",
        coverImage: "/albums/reputation.jpg",
        spotifyAlbumId: "6DEjYFkNZh67HP7R9PSZvv",
        vinylColor: "#151515",
        vinylAccent: "#9c9a94",
        coverColor: "#d6d3cb",
        coverAccent: "#171717",
      },
      {
        id: "ttpd-the-anthology",
        title: "TTPD: The Anthology",
        year: "2024",
        coverImage: "/albums/ttpd-the-anthology.jpg",
        spotifyAlbumId: "5H7ixXZfsNMGbIE5OBSpcb",
        vinylColor: "#33302d",
        vinylAccent: "#b9b4ab",
        coverColor: "#33302d",
        coverAccent: "#8f8a82",
      },
      {
        id: "the-life-of-a-showgirl",
        title: "The Life of a Showgirl",
        year: "2025",
        coverImage: "/albums/the life of a showgirl.jpg",
        spotifyAlbumId: "4a6NzYL1YHRUgx9e3YZI6I",
        vinylColor: "#ef5d1a",
        vinylAccent: "#6eb8c2",
        coverColor: "#ef5d1a",
        coverAccent: "#3d9fb5",
      },
    ],
  },
  {
    id: "olivia-rodrigo",
    name: "Olivia Rodrigo",
    logoImage: "/logo names/Olivia_Rodrigo_(Black).svg",
    albums: [
      {
        id: "you-seem-pretty-sad",
        title: "you seem pretty sad for a girl so in love",
        year: "2026",
        coverImage: "/albums/you seem pretty sad for a girl so in love.jpg",
        spotifyAlbumId: "3WZZF72ihlKPZBS4zSsNHl",
        vinylColor: "#d95f91",
        vinylAccent: "#7d2545",
        coverColor: "#f2a3bf",
        coverAccent: "#bd2f62",
      },
      {
        id: "guts",
        title: "GUTS",
        year: "2023",
        coverImage: "/albums/guts.jpg",
        spotifyAlbumId: "1xJHno7SmdVtZAtXbdbDZp",
        vinylColor: "#6351b8",
        vinylAccent: "#c8b8ff",
        coverColor: "#6e55c8",
        coverAccent: "#232052",
      },
      {
        id: "sour",
        title: "SOUR",
        year: "2021",
        coverImage: "/albums/sour.jpg",
        spotifyAlbumId: "6s84u2TUpR3wdUv4NgKA2j",
        vinylColor: "#c7a7df",
        vinylAccent: "#7d4ab3",
        coverColor: "#c9a8e6",
        coverAccent: "#8d5bb7",
      },
    ],
  },
  {
    id: "sabrina-carpenter",
    name: "Sabrina Carpenter",
    logoImage: "/logo names/sabrina.png",
    albums: [
      {
        id: "short-n-sweet",
        title: "Short n' Sweet",
        year: "2024",
        coverImage: "/albums/hort and sweet.jpg",
        spotifyAlbumId: "3iPSVi54hsacKKl1xIR2eH",
        vinylColor: "#a9d9ea",
        vinylAccent: "#fff0c8",
        coverColor: "#9ccfe5",
        coverAccent: "#f4d58a",
      },
      {
        id: "mans-best-friend",
        title: "Man's Best Friend",
        year: "2025",
        coverImage: "/albums/man's best.jpg",
        spotifyAlbumId: "1aqg30bNvLSWgShZgX4oop",
        vinylColor: "#8b2d3a",
        vinylAccent: "#f1c2a3",
        coverColor: "#8b2d3a",
        coverAccent: "#e4b08e",
      },
    ],
  },
  {
    id: "lady-gaga",
    name: "Lady Gaga",
    logoImage: "/logo names/LadyGaga_2012-2013_Logo.webp",
    albums: [
      {
        id: "born-this-way",
        title: "Born This Way",
        year: "2011",
        coverImage: "/albums/born this way.jpg",
        spotifyAlbumId: "2KkMVsxymoNR7hRmBcMttd",
        vinylColor: "#6f7478",
        vinylAccent: "#d8d8d3",
        coverColor: "#777c82",
        coverAccent: "#222224",
      },
      {
        id: "mayhem",
        title: "MAYHEM",
        year: "2025",
        coverImage: "/albums/mayhem.jpg",
        spotifyAlbumId: "2MHUaRi9OCyTN02SoyRRBJ",
        vinylColor: "#141414",
        vinylAccent: "#3a3a3a",
        coverColor: "#141414",
        coverAccent: "#b31928",
      },
    ],
  },
];

/** They have no shelf: they lie in a pile under the others. */
const sharedMoreAlbums: AlbumEntry[] = [
  {
    artist: { name: "Ariana Grande" },
    album: {
      id: "petal",
      title: "petal",
      year: "2026",
      coverImage: "/albums/petal.jpg",
      spotifyAlbumId: "2k4FmEtXR0WiDW0Ac2QArT",
      vinylColor: "#1d1d1d",
      vinylAccent: "#a8a8a8",
      coverColor: "#1d1d1d",
      coverAccent: "#a8a8a8",
    },
  },
  {
    artist: { name: "Ariana Grande" },
    album: {
      id: "eternal-sunshine",
      title: "eternal sunshine",
      year: "2024",
      coverImage: "/albums/eternal-sunshine.jpg",
      spotifyAlbumId: "5EYKrEDnKhhcNxGedaRQeK",
      vinylColor: "#3a2414",
      vinylAccent: "#c98f4e",
      coverColor: "#3a2414",
      coverAccent: "#c98f4e",
    },
  },
  {
    artist: { name: "Ashe" },
    album: {
      id: "the-girl-of-your-dreams",
      title: "The Girl Of Your Dreams",
      year: "2026",
      coverImage: "/albums/the-girl-of-your-dreams.jpg",
      spotifyAlbumId: "03HD0ohJOvejRoesXWKZFl",
      vinylColor: "#6d66ad",
      vinylAccent: "#e0b45c",
      coverColor: "#6d66ad",
      coverAccent: "#e0b45c",
    },
  },
  {
    artist: { name: "Dolly Parton" },
    album: {
      id: "jolene",
      title: "Jolene",
      year: "1974",
      coverImage: "/albums/jolene.jpg",
      spotifyAlbumId: "5DyOxuvdSmTSNAmkfcsBsj",
      vinylColor: "#f5e88f",
      vinylAccent: "#e0748f",
      coverColor: "#f5e88f",
      coverAccent: "#e0748f",
    },
  },
  {
    artist: { name: "Reneé Rapp" },
    album: {
      id: "bite-me",
      title: "BITE ME",
      year: "2025",
      coverImage: "/albums/bite-me.jpg",
      spotifyAlbumId: "6ULnaZahd0zTGVUBVQO6mN",
      vinylColor: "#d9b48a",
      vinylAccent: "#b4545a",
      coverColor: "#d9b48a",
      coverAccent: "#b4545a",
    },
  },
  {
    artist: { name: "Laufey" },
    album: {
      id: "a-matter-of-time",
      title: "A Matter of Time",
      year: "2025",
      coverImage: "/albums/a-matter-of-time.jpg",
      spotifyAlbumId: "5rMOCuiWWbEBcHaKM69Hmv",
      vinylColor: "#1c3450",
      vinylAccent: "#8fb9d6",
      coverColor: "#1c3450",
      coverAccent: "#8fb9d6",
    },
  },
  {
    artist: { name: "Benson Boone" },
    album: {
      id: "american-heart",
      title: "American Heart",
      year: "2025",
      coverImage: "/albums/american-heart.jpg",
      spotifyAlbumId: "3C0QJ1R0T3xX0BUbOZcdCw",
      vinylColor: "#3a1b14",
      vinylAccent: "#b3322f",
      coverColor: "#3a1b14",
      coverAccent: "#b3322f",
    },
  },
  {
    artist: { name: "Doja Cat" },
    album: {
      id: "vie",
      title: "Vie",
      year: "2025",
      coverImage: "/albums/vie.jpg",
      spotifyAlbumId: "1cqqIH16XzBnDchrXJ9Enf",
      vinylColor: "#1f6fc4",
      vinylAccent: "#f0b91c",
      coverColor: "#1f6fc4",
      coverAccent: "#f0b91c",
    },
  },
];

export const allAlbums = sharedMusicArtists.flatMap((artist) =>
  artist.albums.map((album) => ({ artist, album })),
);

export const siteContent: Record<Language, SiteContent> = {
  en: {
    languageLabel: "Language",
    socialAriaLabel: "Contact links",
    nav: {
      ariaLabel: "Section navigation",
      home: "Home",
      story: "Story",
      projects: "Projects",
      music: "Music",
      contact: "Contact",
      backToTop: "Back to top",
    },
    meta: ["Igualada, Catalonia", "{age} years old", "AI Agents · Software Engineering · Robotics"],
    hero: {
      kicker: "Hey, I’m",
      ledePrefix: "I opened my first computer at nine to figure out ",
      ledeMark: "how it worked",
      ledeSuffix: ". These days, I’m figuring out how to teach AI to use one.",
      intro: "I’m a software engineer at Nemeda, currently working on Computer Buddy, AI agents and the infrastructure behind them.",
      storyAction: "My story",
      buildingAction: "What I’m building",
      contactAction: "Contact",
      flipAriaLabel: "Flip profile photo easter egg",
      aiAlt: "AI-generated professional LinkedIn version of Marc",
      aiNoteTitle: "AI test",
      aiNoteText:
        "Generated while testing image models. I asked for a more appropriate, professional LinkedIn version.",
    },
    timeline: {
      kicker: "My story",
      headline: "What I’ve been taking apart and building since I was nine.",
      seeFullLabel: "See the full story",
      moments: [
        {
          ageLabel: "Age 9",
          dateLabel: "October 8, 2017",
          title: "Opening my first computer",
          note: "I wanted to see what was inside and what each part did.",
          onHome: true,
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "January 5, 2018",
          title: "At the Apple Store",
          note: "I noticed how carefully everything was made, down to the animations. That’s when I got interested in design too.",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "April 10, 2018",
          title: "First Arduino kit",
          note: "I learned with YouTube tutorials. It was the first time something I had programmed worked outside a screen.",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "June 12, 2018",
          title: "Meeting Jibo and Nao",
          note: "My uncle borrowed two robots, Jibo and Nao, from the company he worked with so I could meet them.",
          onHome: true,
          ...sharedTimelineMedia.robots,
        },
        {
          dateLabel: "2024",
          title: "First job as a programmer",
          note: "I joined Nemeda at 16 and started working on products that people actually use.",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          onHome: true,
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "Age 18",
          dateLabel: "March 4, 2026",
          title: "First Mobile World Congress",
          note: "I had followed the industry from the outside for years. This was my first time at the show.",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "Age 18",
          dateLabel: "June 2026",
          title: "I finally got a Jibo",
          note: "I got one eight years after meeting it. The company that made it had closed, so I’m making the software, the voice, the app and the server it needs.",
          page: "jibo",
          linkLabel: "How Jibo Harness works",
          onHome: true,
          image: "/jibo.jpeg",
          imagePosition: "center 50%",
        },
        {
          dateLabel: "2026",
          title: "Computer Buddy",
          note: "I started working on an AI agent that uses a computer the way a person does, with its apps, files and browser.",
          sketch: "buddy",
          link: "https://computerbuddy.ai",
          linkLabel: "computerbuddy.ai",
          onHome: true,
          startsDark: true,
        },
        {
          dateLabel: "2026",
          title: "Running models locally",
          note: "To understand what’s behind an API, I started running open models myself and measuring how they perform on different machines.",
          sketch: "chip",
        },
        {
          dateLabel: "2026",
          title: "One model, many users",
          note: "Serving a model to one person is easy. Now I’m testing how to serve twenty at once without slowing down, with vLLM and SGLang.",
          sketch: "queue",
        },
        {
          title: "Still taking things apart.",
          sketch: "open",
        },
      ],
    },
    projects: {
      kicker: "Selected projects",
      headline: "My own project, and my job.",
      items: [
        {
          tag: "Personal project",
          name: "Jibo Harness",
          role: "From the robot to the server",
          text: "A social robot whose servers shut down. I’ve built the software that runs on it, a voice model with 13.7 million parameters, the iPhone app and the server.",
          stack: ["Go", "C", "SwiftUI", "Reverse engineering"],
          image: "/jibo.jpeg",
          page: "jibo",
          linkLabel: "How it works",
        },
        {
          tag: "Work · 2024 — Now",
          name: "Nemeda",
          role: "Software Engineer",
          text: "AI products for companies. I build native iOS apps in Swift, web apps with React and Python, and now the agents behind Computer Buddy.",
          stack: ["Swift", "React", "Python"],
          image: "/nemeda-logo.svg",
          isLogo: true,
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
      ],
    },
    music: {
      kicker: "Music",
      headline: "Albums I like.",
      body: "On the shelf you can open each one and play it on Spotify.",
      openAlbumLabel: "Open {album} by {artist}",
      closeAlbumLabel: "Close Spotify preview",
      seeAllLabel: "Open the shelf",
      artists: sharedMusicArtists,
      more: { title: "MOAR", dropLabel: "Drop them again", albums: sharedMoreAlbums },
    },
    contact: {
      kicker: "Contact",
      headline: "Write to me.",
      body: "If you’re working on apps, web, AI or robots and want to talk about it, send me a message.",
    },
    game: {
      headline: "Touch some grass.",
      body: "Help the goat climb from island to island. The higher it gets, the later it gets.",
      playLabel: "Play",
      canvasLabel: "A goat in a meadow",
      controls: { pointer: "Move the mouse or use ← →", touch: "Slide your finger sideways" },
      hints: { bubble: "The bubble saves you once", storm: "Dodge the storm, or land on top of it" },
      scoreLabel: "Score",
      bestLabel: "Best",
      pauseLabel: "Pause",
      pausedTitle: "Paused",
      resumeLabel: "Continue",
      leaveLabel: "Leave",
      gameOverTitle: "The goat fell",
      newBestLabel: "New best",
      heightLabel: "Height",
      cloversLabel: "Clovers",
      retryLabel: "Play again",
    },
  },
  es: {
    languageLabel: "Idioma",
    socialAriaLabel: "Enlaces de contacto",
    nav: {
      ariaLabel: "Navegación de secciones",
      home: "Inicio",
      story: "Historia",
      projects: "Proyectos",
      music: "Música",
      contact: "Contacto",
      backToTop: "Volver arriba",
    },
    meta: ["Igualada, Cataluña", "{age} años", "Agentes de IA · Ingeniería de software · Robótica"],
    hero: {
      kicker: "Hola, soy",
      ledePrefix: "Abrí mi primer ordenador a los nueve años para entender ",
      ledeMark: "cómo funcionaba",
      ledeSuffix: ". Ahora intento entender cómo enseñar a la IA a usar uno.",
      intro: "Soy software engineer en Nemeda. Ahora trabajo en Computer Buddy, en agentes de IA y en la infraestructura que los hace funcionar.",
      storyAction: "Mi historia",
      buildingAction: "Qué estoy construyendo",
      contactAction: "Contacto",
      flipAriaLabel: "Girar foto de perfil, easter egg",
      aiAlt: "Versión profesional de Marc para LinkedIn generada con IA",
      aiNoteTitle: "Prueba con IA",
      aiNoteText:
        "La generé probando modelos de imagen. Le pedí una versión más apropiada y profesional para LinkedIn.",
    },
    timeline: {
      kicker: "Mi historia",
      headline: "Lo que he ido desmontando y construyendo desde los nueve años.",
      seeFullLabel: "Ver la historia completa",
      moments: [
        {
          ageLabel: "9 años",
          dateLabel: "8 de octubre de 2017",
          title: "Abriendo mi primer ordenador",
          note: "Quería ver qué había dentro y para qué servía cada pieza.",
          onHome: true,
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "10 años",
          dateLabel: "5 de enero de 2018",
          title: "En la Apple Store",
          note: "Me fijé en lo cuidado que estaba todo, hasta las animaciones. Ahí me empezó a interesar también el diseño.",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "10 años",
          dateLabel: "10 de abril de 2018",
          title: "Mi primer kit de Arduino",
          note: "Aprendí con tutoriales de YouTube. Era la primera vez que algo programado por mí funcionaba fuera de una pantalla.",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "10 años",
          dateLabel: "12 de junio de 2018",
          title: "Conociendo a Jibo y Nao",
          note: "Mi tío consiguió que le prestaran dos robots de la empresa donde trabajaba, Jibo y Nao, para que los conociera.",
          onHome: true,
          ...sharedTimelineMedia.robots,
        },
        {
          dateLabel: "2024",
          title: "Primer trabajo como programador",
          note: "Entré en Nemeda con 16 años y empecé a trabajar en productos que usa gente de verdad.",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          onHome: true,
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "18 años",
          dateLabel: "4 de marzo de 2026",
          title: "Primer Mobile World Congress",
          note: "Llevaba años siguiendo el sector desde fuera. Fue mi primera vez en la feria.",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "18 años",
          dateLabel: "Junio de 2026",
          title: "Por fin tengo un Jibo",
          note: "Conseguí uno ocho años después de conocerlo. La empresa que lo hacía había cerrado, así que estoy haciendo yo el software, la voz, la app y el servidor que necesita.",
          page: "jibo",
          linkLabel: "Cómo funciona Jibo Harness",
          onHome: true,
          image: "/jibo.jpeg",
          imagePosition: "center 50%",
        },
        {
          dateLabel: "2026",
          title: "Computer Buddy",
          note: "Empecé a trabajar en un agente de IA que usa el ordenador como una persona, con sus aplicaciones, sus archivos y su navegador.",
          sketch: "buddy",
          link: "https://computerbuddy.ai",
          linkLabel: "computerbuddy.ai",
          onHome: true,
          startsDark: true,
        },
        {
          dateLabel: "2026",
          title: "Ejecutar modelos en local",
          note: "Para entender qué hay detrás de una API, empecé a ejecutar modelos abiertos yo mismo y a medir cómo rinden en distintas máquinas.",
          sketch: "chip",
        },
        {
          dateLabel: "2026",
          title: "Un modelo, muchos usuarios",
          note: "Servir un modelo a una persona es fácil. Ahora pruebo cómo servir a veinte a la vez sin que se ralentice, con vLLM y SGLang.",
          sketch: "queue",
        },
        {
          title: "Sigo desmontando cosas.",
          sketch: "open",
        },
      ],
    },
    projects: {
      kicker: "Proyectos",
      headline: "Mi proyecto propio y mi trabajo.",
      items: [
        {
          tag: "Proyecto personal",
          name: "Jibo Harness",
          role: "Del robot al servidor",
          text: "Un robot social cuyos servidores cerraron. He hecho el software que corre en él, un modelo de voz de 13,7 millones de parámetros, la app para iPhone y el servidor.",
          stack: ["Go", "C", "SwiftUI", "Ingeniería inversa"],
          image: "/jibo.jpeg",
          page: "jibo",
          linkLabel: "Cómo funciona",
        },
        {
          tag: "Trabajo · 2024 — Hoy",
          name: "Nemeda",
          role: "Software Engineer",
          text: "Productos de IA para empresas. Desarrollo apps nativas de iOS en Swift, aplicaciones web con React y Python, y ahora los agentes de Computer Buddy.",
          stack: ["Swift", "React", "Python"],
          image: "/nemeda-logo.svg",
          isLogo: true,
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
      ],
    },
    music: {
      kicker: "Música",
      headline: "Discos que me gustan.",
      body: "En la estantería puedes abrir cada uno y escucharlo en Spotify.",
      openAlbumLabel: "Abrir {album} de {artist}",
      closeAlbumLabel: "Cerrar preview de Spotify",
      seeAllLabel: "Abrir la estantería",
      artists: sharedMusicArtists,
      more: { title: "MOAR", dropLabel: "Volver a tirarlos", albums: sharedMoreAlbums },
    },
    contact: {
      kicker: "Contacto",
      headline: "Escríbeme.",
      body: "Si trabajas en apps, web, IA o robots y quieres comentarlo, mándame un mensaje.",
    },
    game: {
      headline: "Touch some grass.",
      body: "Ayuda a la cabra a subir de isla en isla. Cuanto más arriba llega, más tarde se hace.",
      playLabel: "Jugar",
      canvasLabel: "Una cabra en un prado",
      controls: { pointer: "Mueve el ratón o usa ← →", touch: "Desliza el dedo a los lados" },
      hints: { bubble: "La burbuja te salva una vez", storm: "Esquiva la tormenta o písala por arriba" },
      scoreLabel: "Puntos",
      bestLabel: "Mejor",
      pauseLabel: "Pausar",
      pausedTitle: "En pausa",
      resumeLabel: "Seguir",
      leaveLabel: "Salir",
      gameOverTitle: "La cabra se ha caído",
      newBestLabel: "Nuevo récord",
      heightLabel: "Altura",
      cloversLabel: "Tréboles",
      retryLabel: "Jugar otra vez",
    },
  },
  ca: {
    languageLabel: "Idioma",
    socialAriaLabel: "Enllaços de contacte",
    nav: {
      ariaLabel: "Navegació de seccions",
      home: "Inici",
      story: "Història",
      projects: "Projectes",
      music: "Música",
      contact: "Contacte",
      backToTop: "Tornar a dalt",
    },
    meta: ["Igualada, Catalunya", "{age} anys", "Agents d’IA · Enginyeria de software · Robòtica"],
    hero: {
      kicker: "Hola, sóc",
      ledePrefix: "Vaig obrir el meu primer ordinador als nou anys per entendre ",
      ledeMark: "com funcionava",
      ledeSuffix: ". Ara miro d’entendre com ensenyar la IA a fer-ne servir un.",
      intro: "Sóc enginyer de software a Nemeda. Ara treballo en Computer Buddy, en agents d’IA i en la infraestructura que els fa funcionar.",
      storyAction: "La meva història",
      buildingAction: "Què estic construint",
      contactAction: "Contacte",
      flipAriaLabel: "Girar la foto de perfil, easter egg",
      aiAlt: "Versió professional d’en Marc per a LinkedIn generada amb IA",
      aiNoteTitle: "Prova amb IA",
      aiNoteText:
        "La vaig generar provant models d’imatge. Li vaig demanar una versió més adequada i professional per a LinkedIn.",
    },
    timeline: {
      kicker: "La meva història",
      headline: "El que he anat desmuntant i construint des dels nou anys.",
      seeFullLabel: "Veure la història completa",
      moments: [
        {
          ageLabel: "9 anys",
          dateLabel: "8 d’octubre de 2017",
          title: "Obrint el meu primer ordinador",
          note: "Volia veure què hi havia dins i per a què servia cada peça.",
          onHome: true,
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "5 de gener de 2018",
          title: "A l’Apple Store",
          note: "Em vaig fixar en com estava tot de cuidat, fins i tot les animacions. Allà em va començar a interessar també el disseny.",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "10 d’abril de 2018",
          title: "El meu primer kit d’Arduino",
          note: "Vaig aprendre amb tutorials de YouTube. Era la primera vegada que una cosa programada per mi funcionava fora d’una pantalla.",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "12 de juny de 2018",
          title: "Coneixent en Jibo i en Nao",
          note: "El meu tiet va aconseguir que li deixessin dos robots de l’empresa on treballava, en Jibo i en Nao, perquè els conegués.",
          onHome: true,
          ...sharedTimelineMedia.robots,
        },
        {
          dateLabel: "2024",
          title: "Primera feina com a programador",
          note: "Vaig entrar a Nemeda amb 16 anys i vaig començar a treballar en productes que fa servir gent de debò.",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          onHome: true,
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "18 anys",
          dateLabel: "4 de març de 2026",
          title: "Primer Mobile World Congress",
          note: "Feia anys que seguia el sector des de fora. Va ser la meva primera vegada a la fira.",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "18 anys",
          dateLabel: "Juny de 2026",
          title: "Per fi tinc un Jibo",
          note: "En vaig aconseguir un vuit anys després de conèixer-lo. L’empresa que el feia havia tancat, així que estic fent jo el programari, la veu, l’app i el servidor que necessita.",
          page: "jibo",
          linkLabel: "Com funciona Jibo Harness",
          onHome: true,
          image: "/jibo.jpeg",
          imagePosition: "center 50%",
        },
        {
          dateLabel: "2026",
          title: "Computer Buddy",
          note: "Vaig començar a treballar en un agent d’IA que fa servir l’ordinador com una persona, amb les seves aplicacions, fitxers i navegador.",
          sketch: "buddy",
          link: "https://computerbuddy.ai",
          linkLabel: "computerbuddy.ai",
          onHome: true,
          startsDark: true,
        },
        {
          dateLabel: "2026",
          title: "Executar models en local",
          note: "Per entendre què hi ha darrere d’una API, vaig començar a executar models oberts jo mateix i a mesurar com rendeixen en diferents màquines.",
          sketch: "chip",
        },
        {
          dateLabel: "2026",
          title: "Un model, molts usuaris",
          note: "Servir un model a una persona és fàcil. Ara provo com servir-ne vint alhora sense que s’alenteixi, amb vLLM i SGLang.",
          sketch: "queue",
        },
        {
          title: "Continuo desmuntant coses.",
          sketch: "open",
        },
      ],
    },
    projects: {
      kicker: "Projectes",
      headline: "El meu projecte propi i la meva feina.",
      items: [
        {
          tag: "Projecte personal",
          name: "Jibo Harness",
          role: "Del robot al servidor",
          text: "Un robot social els servidors del qual van tancar. He fet el programari que hi corre, un model de veu de 13,7 milions de paràmetres, l’app per a iPhone i el servidor.",
          stack: ["Go", "C", "SwiftUI", "Enginyeria inversa"],
          image: "/jibo.jpeg",
          page: "jibo",
          linkLabel: "Com funciona",
        },
        {
          tag: "Feina · 2024 — Avui",
          name: "Nemeda",
          role: "Software Engineer",
          text: "Productes d'IA per a empreses. Desenvolupo apps natives d’iOS en Swift, aplicacions web amb React i Python, i ara els agents de Computer Buddy.",
          stack: ["Swift", "React", "Python"],
          image: "/nemeda-logo.svg",
          isLogo: true,
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
      ],
    },
    music: {
      kicker: "Música",
      headline: "Discos que m’agraden.",
      body: "A la prestatgeria pots obrir cadascun i escoltar-lo a Spotify.",
      openAlbumLabel: "Obrir {album} de {artist}",
      closeAlbumLabel: "Tancar preview de Spotify",
      seeAllLabel: "Obrir la prestatgeria",
      artists: sharedMusicArtists,
      more: { title: "MOAR", dropLabel: "Tornar-los a tirar", albums: sharedMoreAlbums },
    },
    contact: {
      kicker: "Contacte",
      headline: "Escriu-me.",
      body: "Si treballes en apps, web, IA o robots i vols comentar-ho, envia’m un missatge.",
    },
    game: {
      headline: "Touch some grass.",
      body: "Ajuda la cabra a pujar d’illa en illa. Com més amunt arriba, més tard es fa.",
      playLabel: "Juga",
      canvasLabel: "Una cabra en un prat",
      controls: { pointer: "Mou el ratolí o fes servir ← →", touch: "Llisca el dit cap als costats" },
      hints: { bubble: "La bombolla et salva un cop", storm: "Esquiva la tempesta o trepitja-la per sobre" },
      scoreLabel: "Punts",
      bestLabel: "Millor",
      pauseLabel: "Pausa",
      pausedTitle: "En pausa",
      resumeLabel: "Continua",
      leaveLabel: "Surt",
      gameOverTitle: "La cabra ha caigut",
      newBestLabel: "Nou rècord",
      heightLabel: "Alçada",
      cloversLabel: "Trèvols",
      retryLabel: "Torna a jugar",
    },
  },
};
