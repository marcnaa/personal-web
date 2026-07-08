export type Language = "en" | "es" | "ca";

export type TimelineMoment = {
  ageLabel?: string;
  dateLabel: string;
  title: string;
  note: string;
  caption: string;
  visual: "computer" | "fan" | "apple" | "role" | "mwc";
  image?: string;
  imagePosition?: string;
  link?: string;
  linkLabel?: string;
  previewEnd?: boolean;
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

export type SiteContent = {
  languageLabel: string;
  socialAriaLabel: string;
  nav: {
    ariaLabel: string;
    home: string;
    story: string;
    now: string;
    work: string;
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
    timelineAction: string;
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
  now: {
    kicker: string;
    headline: string;
    body: string;
    focusAreas: Array<{
      title: string;
      text: string;
    }>;
  };
  work: {
    kicker: string;
    headline: string;
    items: Array<{
      tag: string;
      name: string;
      role: string;
      text: string;
      stack: string[];
      link: string;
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
  };
  contact: {
    kicker: string;
    headline: string;
    body: string;
  };
  game: {
    kicker: string;
    headline: string;
    body: string;
    buttonLabel: string;
    scoreLabel: string;
    bestLabel: string;
    restartLabel: string;
    loadingLabel: string;
    errorLabel: string;
    gameOverTitle: string;
    finalScoreLabel: string;
    retryLabel: string;
  };
};

export const languageOptions: Array<{ code: Language; label: string; name: string }> = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
  { code: "ca", label: "CA", name: "Català" },
];

const sharedTimelineMedia = {
  fan: {
    visual: "fan",
    image: "/timeline-pool-fan.png",
    imagePosition: "center 48%",
  },
  computer: {
    visual: "computer",
    image: "/timeline-opening-computer.png",
    imagePosition: "center 45%",
  },
  apple: {
    visual: "apple",
    image: "/timeline-apple-store.png",
    imagePosition: "center 50%",
  },
  arduino: {
    visual: "role",
    image: "/timeline-arduino-kit.png",
    imagePosition: "center 42%",
  },
  robots: {
    visual: "mwc",
    image: "/timeline-jibo-nao.png",
    imagePosition: "center 40%",
  },
  laptopBoard: {
    visual: "computer",
    image: "/timeline-laptop-board.png",
    imagePosition: "center 48%",
  },
  firstWork: {
    visual: "role",
    image: "/timeline-first-work.png",
    imagePosition: "center 50%",
  },
  mwc: {
    visual: "mwc",
    image: "/timeline-mwc-2026.png",
    imagePosition: "center 42%",
  },
} satisfies Record<string, Pick<TimelineMoment, "visual" | "image" | "imagePosition">>;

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

export const siteContent: Record<Language, SiteContent> = {
  en: {
    languageLabel: "Language",
    socialAriaLabel: "Contact links",
    nav: {
      ariaLabel: "Section navigation",
      home: "Home",
      story: "Story",
      now: "Now",
      work: "Work",
      music: "Music",
      contact: "Contact",
      backToTop: "Back to top",
    },
    meta: ["Igualada, Catalonia", "Software Engineer @ Nemeda", "Swift · React · Python"],
    hero: {
      kicker: "Hey, I’m",
      ledePrefix: "I opened my first computer at nine just to see ",
      ledeMark: "how it worked",
      ledeSuffix: ". I never really stopped — now I’m 18 and I build mobile, web and AI products at Nemeda.",
      timelineAction: "Timeline",
      contactAction: "Contact",
      flipAriaLabel: "Flip profile photo easter egg",
      aiAlt: "AI-generated professional LinkedIn version of Marc",
      aiNoteTitle: "AI test",
      aiNoteText:
        "Generated while testing image models. I asked for a more appropriate, professional LinkedIn version.",
    },
    timeline: {
      kicker: "From curiosity to craft",
      headline: "This is not a CV. It’s the trail of things I couldn’t leave alone.",
      seeFullLabel: "See the full story",
      moments: [
        {
          ageLabel: "Age 9",
          dateLabel: "August 7, 2017",
          title: "Fixing a fan by the pool",
          note: "Everyone else was swimming. I had found a broken fan, and suddenly the afternoon had a purpose.",
          caption: "poolside repair",
          ...sharedTimelineMedia.fan,
        },
        {
          ageLabel: "Age 9",
          dateLabel: "October 8, 2017",
          title: "Opening my first computer",
          note: "Using it was never going to be enough. I needed to know what was inside.",
          caption: "first teardown",
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "January 5, 2018",
          title: "The Apple Store moment",
          note: "Everything felt deliberate — every animation, every detail. That day I understood technology could be designed, not just assembled.",
          caption: "first Mac moment",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "April 10, 2018",
          title: "First Arduino kit",
          note: "A starter kit, a pile of YouTube tutorials, and the first time my code made something happen in the real world. There was no going back.",
          caption: "first code experiments",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "June 12, 2018",
          title: "Meeting Jibo and Nao",
          note: "My uncle borrowed two robots from the company he worked with so I could meet them. One of them was called Jibo. Remember that name.",
          caption: "robot obsession",
          previewEnd: true,
          ...sharedTimelineMedia.robots,
        },
        {
          ageLabel: "Age 13",
          dateLabel: "January 6, 2021",
          title: "Mapping a laptop board",
          note: "An old laptop finally died, so I pulled out its board and spent weeks figuring out what every single chip was for.",
          caption: "what does this do?",
          ...sharedTimelineMedia.laptopBoard,
        },
        {
          dateLabel: "2024",
          title: "First job as a programmer",
          note: "At 16, curiosity officially became a job. At Nemeda I started building real products for real users — and everything clicked.",
          caption: "started building",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "Age 18",
          dateLabel: "March 4, 2026",
          title: "First Mobile World Congress",
          note: "After years of watching this industry from the outside, I finally walked in. Badge on, eyes everywhere, so much still to learn.",
          caption: "industry up close",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "Age 18",
          dateLabel: "June 2026",
          title: "I finally got a Jibo",
          note: "Eight years after we first met, Jibo sits on my desk. The company behind it shut down years ago, so I joined the community bringing it back to life — this time, from the inside.",
          caption: "dream, fulfilled",
          link: "https://www.jiborevived.com/",
          linkLabel: "jiborevived.com",
          visual: "mwc",
          image: "/jibo.jpeg",
          imagePosition: "center 50%",
        },
      ],
    },
    now: {
      kicker: "Now",
      headline: "I don’t just want to write code. I want to build products that feel fast, useful and considered.",
      body: "Day to day I move across product, frontend, backend and mobile. The interesting problems live right where technical decisions meet actual humans.",
      focusAreas: [
        {
          title: "Product sense",
          text: "I like understanding why something should exist before deciding how to build it.",
        },
        {
          title: "Engineering care",
          text: "Swift, React or Python — the goal is always the same: things that work, read well and last.",
        },
        {
          title: "18 and counting",
          text: "I’m early in my career, and honestly that’s the fun part: there is always something new to learn.",
        },
      ],
    },
    work: {
      kicker: "What I build",
      headline: "Where curiosity turns into things people actually use.",
      items: [
        {
          tag: "Work · 2024 — Now",
          name: "Nemeda",
          role: "Software Engineer",
          text: "AI products for companies. I build native iOS apps in Swift, web apps with React and Python, and product work like TWYD — built to scale, easy to maintain, and centered on the people using them.",
          stack: ["Swift", "React", "Python"],
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
        {
          tag: "Personal project",
          name: "OpenJibo — Jibo Revival",
          role: "Infrastructure & app",
          text: "Jibo went silent when its servers shut down. With the revival community I work on the infrastructure and the app, bringing its functionality back — locally, and this time for good.",
          stack: ["Infra", "App", "Reverse engineering"],
          link: "https://www.jiborevived.com/",
          linkLabel: "jiborevived.com",
        },
      ],
    },
    music: {
      kicker: "Music I keep close",
      headline: "A shelf of albums that live in my head.",
      body: "Some albums you play once. Others just won't leave you alone. These are the second kind.",
      openAlbumLabel: "Open {album} by {artist}",
      closeAlbumLabel: "Close Spotify preview",
      seeAllLabel: "Open the shelf",
      artists: sharedMusicArtists,
    },
    contact: {
      kicker: "Contact",
      headline: "Still learning, still building, still curious.",
      body: "If you’re building something interesting in mobile, web or AI — or you just want to talk shop — my inbox is open.",
    },
    game: {
      kicker: "Tiny break",
      headline: "Touch some grass.",
      body: "Help the goat jump through the sky and see how high you can go.",
      buttonLabel: "Touch some grass",
      scoreLabel: "Score",
      bestLabel: "Best",
      restartLabel: "Restart",
      loadingLabel: "Growing the grass...",
      errorLabel: "The meadow did not load. Try refreshing the page.",
      gameOverTitle: "You fell",
      finalScoreLabel: "Final score",
      retryLabel: "Retry",
    },
  },
  es: {
    languageLabel: "Idioma",
    socialAriaLabel: "Enlaces de contacto",
    nav: {
      ariaLabel: "Navegación de secciones",
      home: "Inicio",
      story: "Historia",
      now: "Ahora",
      work: "Trabajo",
      music: "Música",
      contact: "Contacto",
      backToTop: "Volver arriba",
    },
    meta: ["Igualada, Cataluña", "Software Engineer @ Nemeda", "Swift · React · Python"],
    hero: {
      kicker: "Hola, soy",
      ledePrefix: "Abrí mi primer ordenador a los nueve años solo para ver ",
      ledeMark: "cómo funcionaba",
      ledeSuffix: ". Nunca paré — ahora tengo 18 y construyo productos móviles, web y de IA en Nemeda.",
      timelineAction: "Cronología",
      contactAction: "Contacto",
      flipAriaLabel: "Girar foto de perfil, easter egg",
      aiAlt: "Versión profesional de Marc para LinkedIn generada con IA",
      aiNoteTitle: "Prueba con IA",
      aiNoteText:
        "La generé probando modelos de imagen. Le pedí una versión más apropiada y profesional para LinkedIn.",
    },
    timeline: {
      kicker: "De la curiosidad al oficio",
      headline: "Esto no es un CV. Es el rastro de las cosas que no podía dejar en paz.",
      seeFullLabel: "Ver la historia completa",
      moments: [
        {
          ageLabel: "9 años",
          dateLabel: "7 de agosto de 2017",
          title: "Arreglando un ventilador en la piscina",
          note: "Todos estaban bañándose. Yo había encontrado un ventilador roto, y de repente la tarde tenía un propósito.",
          caption: "reparación en piscina",
          ...sharedTimelineMedia.fan,
        },
        {
          ageLabel: "9 años",
          dateLabel: "8 de octubre de 2017",
          title: "Abriendo mi primer ordenador",
          note: "Usarlo nunca iba a ser suficiente. Necesitaba saber qué había dentro.",
          caption: "primer desmontaje",
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "10 años",
          dateLabel: "5 de enero de 2018",
          title: "El momento Apple Store",
          note: "Todo se sentía deliberado: cada animación, cada detalle. Ese día entendí que la tecnología se podía diseñar, no solo ensamblar.",
          caption: "primer momento Mac",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "10 años",
          dateLabel: "10 de abril de 2018",
          title: "Mi primer kit de Arduino",
          note: "Un kit, una pila de tutoriales de YouTube y la primera vez que mi código hizo que algo pasara en el mundo real. Ya no había vuelta atrás.",
          caption: "primeras pruebas con código",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "10 años",
          dateLabel: "12 de junio de 2018",
          title: "Conociendo a Jibo y Nao",
          note: "Mi tío consiguió que le prestaran dos robots de la empresa donde trabajaba para que los conociera. Uno se llamaba Jibo. Recuerda ese nombre.",
          caption: "obsesión con robots",
          previewEnd: true,
          ...sharedTimelineMedia.robots,
        },
        {
          ageLabel: "13 años",
          dateLabel: "6 de enero de 2021",
          title: "Entendiendo la placa de un portátil",
          note: "Un portátil viejo dejó de funcionar, así que saqué su placa y pasé semanas averiguando para qué servía cada chip.",
          caption: "¿qué hace esto?",
          ...sharedTimelineMedia.laptopBoard,
        },
        {
          dateLabel: "2024",
          title: "Primer trabajo como programador",
          note: "A los 16, la curiosidad se convirtió oficialmente en trabajo. En Nemeda empecé a construir productos reales para usuarios reales — y todo encajó.",
          caption: "empezando a construir",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "18 años",
          dateLabel: "4 de marzo de 2026",
          title: "Primer Mobile World Congress",
          note: "Después de años mirando esta industria desde fuera, por fin entré. Acreditación puesta, ojos por todas partes y muchísimo por aprender.",
          caption: "industria de cerca",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "18 años",
          dateLabel: "Junio de 2026",
          title: "Por fin tengo un Jibo",
          note: "Ocho años después de conocernos, Jibo está en mi escritorio. La empresa que lo creó cerró hace años, así que me uní a la comunidad que le está devolviendo la vida — esta vez, desde dentro.",
          caption: "sueño cumplido",
          link: "https://www.jiborevived.com/",
          linkLabel: "jiborevived.com",
          visual: "mwc",
          image: "/jibo.jpeg",
          imagePosition: "center 50%",
        },
      ],
    },
    now: {
      kicker: "Ahora",
      headline: "No quiero solo escribir código. Quiero construir productos rápidos, útiles y pensados con cuidado.",
      body: "En el día a día me muevo entre producto, frontend, backend y mobile. Los problemas interesantes viven justo donde las decisiones técnicas se encuentran con personas de verdad.",
      focusAreas: [
        {
          title: "Criterio de producto",
          text: "Me gusta entender por qué algo debería existir antes de decidir cómo construirlo.",
        },
        {
          title: "Cuidado técnico",
          text: "Da igual si es Swift, React o Python: el objetivo es el mismo. Cosas que funcionan, se leen bien y duran.",
        },
        {
          title: "18 años y subiendo",
          text: "Estoy al principio de mi carrera, y sinceramente esa es la parte divertida: siempre hay algo nuevo que aprender.",
        },
      ],
    },
    work: {
      kicker: "Lo que construyo",
      headline: "Donde la curiosidad se convierte en cosas que la gente usa de verdad.",
      items: [
        {
          tag: "Trabajo · 2024 — Hoy",
          name: "Nemeda",
          role: "Software Engineer",
          text: "Productos de IA para empresas. Desarrollo apps nativas de iOS en Swift, aplicaciones web con React y Python, y producto como TWYD — pensado para escalar, fácil de mantener y centrado en quien lo usa.",
          stack: ["Swift", "React", "Python"],
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
        {
          tag: "Proyecto personal",
          name: "OpenJibo — Jibo Revival",
          role: "Infraestructura y app",
          text: "Jibo se quedó en silencio cuando cerraron sus servidores. Con la comunidad de revival trabajo en la infraestructura y en la app, devolviéndole su funcionalidad — en local, y esta vez para siempre.",
          stack: ["Infra", "App", "Ingeniería inversa"],
          link: "https://www.jiborevived.com/",
          linkLabel: "jiborevived.com",
        },
      ],
    },
    music: {
      kicker: "Música que me gusta",
      headline: "Una estantería de discos que viven en mi cabeza.",
      body: "Hay discos que pones una vez y discos que no te dejan en paz. Estos son de los segundos.",
      openAlbumLabel: "Abrir {album} de {artist}",
      closeAlbumLabel: "Cerrar preview de Spotify",
      seeAllLabel: "Abrir la estantería",
      artists: sharedMusicArtists,
    },
    contact: {
      kicker: "Contacto",
      headline: "Sigo aprendiendo, sigo construyendo, sigo teniendo curiosidad.",
      body: "Si estás construyendo algo interesante en mobile, web o IA — o simplemente te apetece hablar de tecnología — escríbeme. Mi bandeja de entrada está abierta.",
    },
    game: {
      kicker: "Mini descanso",
      headline: "Touch some grass.",
      body: "Ayuda a la cabra a saltar entre plataformas y mira hasta dónde puedes subir.",
      buttonLabel: "Touch some grass",
      scoreLabel: "Puntos",
      bestLabel: "Mejor",
      restartLabel: "Reiniciar",
      loadingLabel: "Haciendo crecer la hierba...",
      errorLabel: "La pradera no se ha cargado. Prueba a recargar la página.",
      gameOverTitle: "Te has caído",
      finalScoreLabel: "Puntuación",
      retryLabel: "Reintentar",
    },
  },
  ca: {
    languageLabel: "Idioma",
    socialAriaLabel: "Enllaços de contacte",
    nav: {
      ariaLabel: "Navegació de seccions",
      home: "Inici",
      story: "Història",
      now: "Ara",
      work: "Feina",
      music: "Música",
      contact: "Contacte",
      backToTop: "Tornar a dalt",
    },
    meta: ["Igualada, Catalunya", "Software Engineer @ Nemeda", "Swift · React · Python"],
    hero: {
      kicker: "Hola, sóc",
      ledePrefix: "Vaig obrir el meu primer ordinador als nou anys només per veure ",
      ledeMark: "com funcionava",
      ledeSuffix: ". No vaig parar mai — ara tinc 18 anys i construeixo productes mòbils, web i d’IA a Nemeda.",
      timelineAction: "Cronologia",
      contactAction: "Contacte",
      flipAriaLabel: "Girar la foto de perfil, easter egg",
      aiAlt: "Versió professional d’en Marc per a LinkedIn generada amb IA",
      aiNoteTitle: "Prova amb IA",
      aiNoteText:
        "La vaig generar provant models d’imatge. Li vaig demanar una versió més adequada i professional per a LinkedIn.",
    },
    timeline: {
      kicker: "De la curiositat a l’ofici",
      headline: "Això no és un CV. És el rastre de les coses que no podia deixar estar.",
      seeFullLabel: "Veure la història completa",
      moments: [
        {
          ageLabel: "9 anys",
          dateLabel: "7 d’agost de 2017",
          title: "Arreglant un ventilador a la piscina",
          note: "Tothom s’estava banyant. Jo havia trobat un ventilador espatllat, i de sobte la tarda tenia un propòsit.",
          caption: "reparació a la piscina",
          ...sharedTimelineMedia.fan,
        },
        {
          ageLabel: "9 anys",
          dateLabel: "8 d’octubre de 2017",
          title: "Obrint el meu primer ordinador",
          note: "Fer-lo servir mai no seria suficient. Necessitava saber què hi havia dins.",
          caption: "primer desmuntatge",
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "5 de gener de 2018",
          title: "El moment Apple Store",
          note: "Tot se sentia deliberat: cada animació, cada detall. Aquell dia vaig entendre que la tecnologia es podia dissenyar, no només muntar.",
          caption: "primer moment Mac",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "10 d’abril de 2018",
          title: "El meu primer kit d’Arduino",
          note: "Un kit, una pila de tutorials de YouTube i la primera vegada que el meu codi va fer que passés alguna cosa al món real. Ja no hi havia marxa enrere.",
          caption: "primeres proves amb codi",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "12 de juny de 2018",
          title: "Coneixent en Jibo i en Nao",
          note: "El meu tiet va aconseguir que li deixessin dos robots de l’empresa on treballava perquè els conegués. Un es deia Jibo. Recorda aquest nom.",
          caption: "obsessió pels robots",
          previewEnd: true,
          ...sharedTimelineMedia.robots,
        },
        {
          ageLabel: "13 anys",
          dateLabel: "6 de gener de 2021",
          title: "Explorant la placa d’un portàtil",
          note: "Un portàtil vell va deixar de funcionar, així que en vaig treure la placa i vaig passar setmanes esbrinant per a què servia cada xip.",
          caption: "què fa això?",
          ...sharedTimelineMedia.laptopBoard,
        },
        {
          dateLabel: "2024",
          title: "Primera feina com a programador",
          note: "Als 16, la curiositat es va convertir oficialment en feina. A Nemeda vaig començar a construir productes reals per a usuaris reals — i tot va encaixar.",
          caption: "començant a construir",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "18 anys",
          dateLabel: "4 de març de 2026",
          title: "Primer Mobile World Congress",
          note: "Després d’anys mirant aquesta indústria des de fora, per fi hi vaig entrar. Acreditació posada, ulls per tot arreu i moltíssim per aprendre.",
          caption: "indústria de prop",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "18 anys",
          dateLabel: "Juny de 2026",
          title: "Per fi tinc un Jibo",
          note: "Vuit anys després de conèixer-nos, en Jibo és al meu escriptori. L’empresa que el va crear va tancar fa anys, així que em vaig unir a la comunitat que li està tornant la vida — aquesta vegada, des de dins.",
          caption: "somni complert",
          link: "https://www.jiborevived.com/",
          linkLabel: "jiborevived.com",
          visual: "mwc",
          image: "/jibo.jpeg",
          imagePosition: "center 50%",
        },
      ],
    },
    now: {
      kicker: "Ara",
      headline: "No vull només escriure codi. Vull construir productes ràpids, útils i pensats amb cura.",
      body: "En el dia a dia em moc entre producte, frontend, backend i mobile. Els problemes interessants viuen just on les decisions tècniques es troben amb persones de veritat.",
      focusAreas: [
        {
          title: "Criteri de producte",
          text: "M’agrada entendre per què una cosa hauria d’existir abans de decidir com construir-la.",
        },
        {
          title: "Cura tècnica",
          text: "Tant és si és Swift, React o Python: l’objectiu és el mateix. Coses que funcionen, es llegeixen bé i duren.",
        },
        {
          title: "18 anys i pujant",
          text: "Estic al principi de la meva carrera, i sincerament aquesta és la part divertida: sempre hi ha alguna cosa nova per aprendre.",
        },
      ],
    },
    work: {
      kicker: "El que construeixo",
      headline: "On la curiositat es converteix en coses que la gent fa servir de debò.",
      items: [
        {
          tag: "Feina · 2024 — Avui",
          name: "Nemeda",
          role: "Software Engineer",
          text: "Productes d'IA per a empreses. Desenvolupo apps natives d'iOS en Swift, aplicacions web amb React i Python, i producte com TWYD — pensat per escalar, fàcil de mantenir i centrat en qui el fa servir.",
          stack: ["Swift", "React", "Python"],
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
        {
          tag: "Projecte personal",
          name: "OpenJibo — Jibo Revival",
          role: "Infraestructura i app",
          text: "En Jibo es va quedar en silenci quan van tancar els seus servidors. Amb la comunitat de revival treballo en la infraestructura i en l'app, tornant-li la funcionalitat — en local, i aquesta vegada per sempre.",
          stack: ["Infra", "App", "Enginyeria inversa"],
          link: "https://www.jiborevived.com/",
          linkLabel: "jiborevived.com",
        },
      ],
    },
    music: {
      kicker: "Música que m'agrada",
      headline: "Una prestatgeria de discos que viuen en el meu cap.",
      body: "Hi ha discos que poses un cop i discos que no et deixen en pau. Aquests són dels segons.",
      openAlbumLabel: "Obrir {album} de {artist}",
      closeAlbumLabel: "Tancar preview de Spotify",
      seeAllLabel: "Obrir la prestatgeria",
      artists: sharedMusicArtists,
    },
    contact: {
      kicker: "Contacte",
      headline: "Continuo aprenent, continuo construint, continuo tenint curiositat.",
      body: "Si estàs construint alguna cosa interessant en mobile, web o IA — o simplement et ve de gust parlar de tecnologia — escriu-me. La meva safata d’entrada està oberta.",
    },
    game: {
      kicker: "Mini descans",
      headline: "Touch some grass.",
      body: "Ajuda la cabra a saltar entre plataformes i mira fins on pots pujar.",
      buttonLabel: "Touch some grass",
      scoreLabel: "Punts",
      bestLabel: "Millor",
      restartLabel: "Reiniciar",
      loadingLabel: "Fent créixer l’herba...",
      errorLabel: "El prat no s’ha carregat. Prova de recarregar la pàgina.",
      gameOverTitle: "Has caigut",
      finalScoreLabel: "Puntuació",
      retryLabel: "Torna-hi",
    },
  },
};
