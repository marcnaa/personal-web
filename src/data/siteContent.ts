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
    meta: ["Igualada, Catalonia", "Software Engineer", "React · Python · Swift"],
    hero: {
      kicker: "Personal web",
      ledePrefix: "I’ve always been curious about ",
      ledeMark: "how things work",
      ledeSuffix: ". Now I build digital products and keep learning along the way.",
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
      headline: "Not a CV timeline. More like a trail of things I could not stop looking into.",
      seeFullLabel: "See the full story",
      moments: [
        {
          ageLabel: "Age 9",
          dateLabel: "August 7, 2017",
          title: "Fixing a fan by the pool",
          note: "A small broken object was enough to turn a normal afternoon into a problem worth solving.",
          caption: "poolside repair",
          ...sharedTimelineMedia.fan,
        },
        {
          ageLabel: "Age 9",
          dateLabel: "October 8, 2017",
          title: "Opening my first computer",
          note: "I wanted to see what was inside. I did not just want to use it. I wanted to understand it.",
          caption: "first teardown",
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "January 5, 2018",
          title: "The Apple Store moment",
          note: "I remember being fascinated by how polished everything felt. Technology could be intentional, not just functional.",
          caption: "first Mac moment",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "April 10, 2018",
          title: "First Arduino kit",
          note: "A kit, YouTube tutorials and the first feeling that code could make something happen in the real world.",
          caption: "first code experiments",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "Age 10",
          dateLabel: "June 12, 2018",
          title: "Meeting Jibo and Nao",
          note: "My uncle borrowed two robots from the company he worked with so I could meet them.",
          caption: "robot obsession",
          previewEnd: true,
          ...sharedTimelineMedia.robots,
        },
        {
          ageLabel: "Age 13",
          dateLabel: "January 6, 2021",
          title: "Mapping a laptop board",
          note: "I took the board out of an old laptop that no longer worked and spent time looking up what each piece was.",
          caption: "what does this do?",
          ...sharedTimelineMedia.laptopBoard,
        },
        {
          dateLabel: "2024",
          title: "First role as a programmer",
          note: "That curiosity started turning into real work at Nemeda. Building for users made it all feel concrete.",
          caption: "started building",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "Age 18",
          dateLabel: "March 4, 2026",
          title: "First Mobile World Congress",
          note: "Being there felt like stepping into the industry I had been looking at for years, with much more still to learn.",
          caption: "industry up close",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "Age 18",
          dateLabel: "June 2026",
          title: "I finally got a Jibo",
          note: "Years later, I finally got my own Jibo and joined a community working on bringing it back to life. The robot I was fascinated by as a kid is now on my desk — and I am helping revive it.",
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
      headline: "I do not just want to write code. I want to build products that feel useful, fast and considered.",
      body: "I like working across product, frontend, backend and mobile. The interesting part is where the technical decisions and the human experience meet.",
      focusAreas: [
        {
          title: "Product sense",
          text: "I like understanding why something should exist before deciding how to build it.",
        },
        {
          title: "Engineering care",
          text: "Frontend, backend and mobile feel connected when the experience is clear and reliable.",
        },
        {
          title: "Early, serious growth",
          text: "I am still early in my career, but very serious about learning and doing good work.",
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
          text: "AI solutions for companies. I build native iOS apps in Swift, web apps with React and Python, and product work like TWYD — features that stay scalable, maintainable and centered on the people using them.",
          stack: ["Swift", "React", "Python"],
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
        {
          tag: "Personal project",
          name: "OpenJibo — Jibo Revival",
          role: "Infrastructure & app",
          text: "Bringing Jibo back to life — the social robot that went silent when its servers shut down. With the revival community I work on part of the infrastructure and the app, restoring its functionality locally.",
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
      body: "I am interested in thoughtful products, useful systems, clean interfaces and the kind of work that keeps revealing new things.",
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
    meta: ["Igualada, Cataluña", "Ingeniero de software", "React · Python · Swift"],
    hero: {
      kicker: "Web personal",
      ledePrefix: "Siempre he tenido curiosidad por ",
      ledeMark: "cómo funcionan las cosas",
      ledeSuffix: ". Ahora construyo productos digitales y sigo aprendiendo por el camino.",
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
      headline: "No es una cronología de CV. Es más bien un rastro de cosas que no podía dejar de investigar.",
      seeFullLabel: "Ver la historia completa",
      moments: [
        {
          ageLabel: "9 años",
          dateLabel: "7 de agosto de 2017",
          title: "Arreglando un ventilador en la piscina",
          note: "Un objeto roto bastaba para convertir una tarde normal en un problema que merecía la pena resolver.",
          caption: "reparación en piscina",
          ...sharedTimelineMedia.fan,
        },
        {
          ageLabel: "9 años",
          dateLabel: "8 de octubre de 2017",
          title: "Abriendo mi primer ordenador",
          note: "Quería ver qué había dentro. No quería solo usarlo. Quería entenderlo.",
          caption: "primer desmontaje",
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "10 años",
          dateLabel: "5 de enero de 2018",
          title: "El momento Apple Store",
          note: "Recuerdo quedarme fascinado por lo pulido que se sentía todo. La tecnología podía ser intencional, no solo funcional.",
          caption: "primer momento Mac",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "10 años",
          dateLabel: "10 de abril de 2018",
          title: "Mi primer kit de Arduino",
          note: "Un kit, tutoriales de YouTube y la primera sensación de que el código podía hacer que algo pasara en el mundo real.",
          caption: "primeras pruebas con código",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "10 años",
          dateLabel: "12 de junio de 2018",
          title: "Conociendo a Jibo y Nao",
          note: "Mi tío consiguió que le prestaran dos robots de la empresa donde trabajaba para que pudiera conocerlos.",
          caption: "obsesión con robots",
          previewEnd: true,
          ...sharedTimelineMedia.robots,
        },
        {
          ageLabel: "13 años",
          dateLabel: "6 de enero de 2021",
          title: "Entendiendo la placa de un portátil",
          note: "Saqué la placa de un portátil antiguo que ya no funcionaba y estuve buscando qué era cada pieza.",
          caption: "¿qué hace esto?",
          ...sharedTimelineMedia.laptopBoard,
        },
        {
          dateLabel: "2024",
          title: "Primer puesto como programador",
          note: "Esa curiosidad empezó a convertirse en trabajo real en Nemeda. Construir para usuarios hizo que todo se sintiera más concreto.",
          caption: "empezando a construir",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "18 años",
          dateLabel: "4 de marzo de 2026",
          title: "Primer Mobile World Congress",
          note: "Estar allí fue como entrar en la industria que llevaba años mirando desde fuera, con muchísimo todavía por aprender.",
          caption: "industria de cerca",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "18 años",
          dateLabel: "Junio de 2026",
          title: "Por fin tengo un Jibo",
          note: "Años después, por fin conseguí mi propio Jibo y me uní a una comunidad que trabaja en devolverle la vida. El robot que me fascinaba de pequeño ahora está en mi escritorio — y estoy ayudando a revivirlo.",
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
      headline: "No me interesa solo escribir código. Me interesa construir productos útiles, rápidos y pensados con cuidado.",
      body: "Me gusta moverme entre producto, frontend, backend y mobile. Lo interesante aparece donde se cruzan las decisiones técnicas y la experiencia humana.",
      focusAreas: [
        {
          title: "Criterio de producto",
          text: "Me gusta entender por qué algo debería existir antes de decidir cómo construirlo.",
        },
        {
          title: "Cuidado técnico",
          text: "Frontend, backend y mobile se sienten conectados cuando la experiencia es clara y fiable.",
        },
        {
          title: "Crecimiento temprano, serio",
          text: "Estoy al principio de mi carrera, pero me tomo muy en serio aprender y hacer buen trabajo.",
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
          text: "Soluciones de IA para empresas. Desarrollo apps nativas de iOS en Swift, aplicaciones web con React y Python, y producto como TWYD — features escalables, mantenibles y centradas en quien las usa.",
          stack: ["Swift", "React", "Python"],
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
        {
          tag: "Proyecto personal",
          name: "OpenJibo — Jibo Revival",
          role: "Infraestructura y app",
          text: "Devolver la vida a Jibo, el robot social que se apagó cuando cerraron sus servidores. Con la comunidad de revival trabajo en parte de la infraestructura y en la app, restaurando su funcionalidad en local.",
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
      body: "Me interesan los productos pensados con cuidado, los sistemas útiles, las interfaces limpias y el tipo de trabajo que te sigue enseñando cosas.",
    },
    game: {
      kicker: "",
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
    meta: ["Igualada, Catalunya", "Enginyer de software", "React · Python · Swift"],
    hero: {
      kicker: "Web personal",
      ledePrefix: "Sempre he tingut curiositat per ",
      ledeMark: "com funcionen les coses",
      ledeSuffix: ". Ara construeixo productes digitals i continuo aprenent pel camí.",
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
      headline: "No és una cronologia de CV. És més aviat un rastre de coses que no podia deixar d’investigar.",
      seeFullLabel: "Veure la història completa",
      moments: [
        {
          ageLabel: "9 anys",
          dateLabel: "7 d’agost de 2017",
          title: "Arreglant un ventilador a la piscina",
          note: "Un objecte trencat era suficient per convertir una tarda normal en un problema que valia la pena resoldre.",
          caption: "reparació a la piscina",
          ...sharedTimelineMedia.fan,
        },
        {
          ageLabel: "9 anys",
          dateLabel: "8 d’octubre de 2017",
          title: "Obrint el meu primer ordinador",
          note: "Volia veure què hi havia dins. No només el volia fer servir. El volia entendre.",
          caption: "primer desmuntatge",
          ...sharedTimelineMedia.computer,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "5 de gener de 2018",
          title: "El moment Apple Store",
          note: "Recordo quedar fascinat per com de polit se sentia tot. La tecnologia podia ser intencionada, no només funcional.",
          caption: "primer moment Mac",
          ...sharedTimelineMedia.apple,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "10 d’abril de 2018",
          title: "El meu primer kit d’Arduino",
          note: "Un kit, tutorials de YouTube i la primera sensació que el codi podia fer que passessin coses al món real.",
          caption: "primeres proves amb codi",
          ...sharedTimelineMedia.arduino,
        },
        {
          ageLabel: "10 anys",
          dateLabel: "12 de juny de 2018",
          title: "Coneixent en Jibo i en Nao",
          note: "El meu tiet va aconseguir que li deixessin dos robots de l’empresa on treballava perquè els pogués conèixer.",
          caption: "obsessió pels robots",
          previewEnd: true,
          ...sharedTimelineMedia.robots,
        },
        {
          ageLabel: "13 anys",
          dateLabel: "6 de gener de 2021",
          title: "Explorant la placa d’un portàtil",
          note: "Vaig treure la placa d’un portàtil antic que ja no funcionava i vaig estar buscant què era cada peça.",
          caption: "què fa això?",
          ...sharedTimelineMedia.laptopBoard,
        },
        {
          dateLabel: "2024",
          title: "Primera feina com a programador",
          note: "Aquella curiositat va començar a convertir-se en feina real a Nemeda. Construir per a usuaris va fer que tot fos més concret.",
          caption: "començant a construir",
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
          ...sharedTimelineMedia.firstWork,
        },
        {
          ageLabel: "18 anys",
          dateLabel: "4 de març de 2026",
          title: "Primer Mobile World Congress",
          note: "Ser-hi va ser com entrar a la indústria que feia anys que mirava de fora, amb moltíssim encara per aprendre.",
          caption: "indústria de prop",
          ...sharedTimelineMedia.mwc,
        },
        {
          ageLabel: "18 anys",
          dateLabel: "Juny de 2026",
          title: "Per fi tinc un Jibo",
          note: "Anys després, per fi vaig aconseguir el meu propi Jibo i em vaig unir a una comunitat que treballa per tornar-li la vida. El robot que em fascinava de petit ara és al meu escriptori — i estic ajudant a reviure’l.",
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
      headline: "No m’interessa només escriure codi. M’interessa construir productes útils, ràpids i pensats amb cura.",
      body: "M’agrada moure’m entre producte, frontend, backend i mobile. La part interessant apareix on es troben les decisions tècniques i l’experiència humana.",
      focusAreas: [
        {
          title: "Criteri de producte",
          text: "M’agrada entendre per què una cosa hauria d’existir abans de decidir com construir-la.",
        },
        {
          title: "Cura tècnica",
          text: "Frontend, backend i mobile se senten connectats quan l’experiència és clara i fiable.",
        },
        {
          title: "Creixement inicial, seriós",
          text: "Encara estic al principi de la meva carrera, però em prenc molt seriosament aprendre i fer bona feina.",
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
          text: "Solucions d'IA per a empreses. Desenvolupo apps natives d'iOS en Swift, aplicacions web amb React i Python, i producte com TWYD — features escalables, mantenibles i centrades en qui les fa servir.",
          stack: ["Swift", "React", "Python"],
          link: "https://nemeda.io",
          linkLabel: "nemeda.io",
        },
        {
          tag: "Projecte personal",
          name: "OpenJibo — Jibo Revival",
          role: "Infraestructura i app",
          text: "Tornar la vida a Jibo, el robot social que es va apagar quan van tancar els seus servidors. Amb la comunitat de revival treballo en part de la infraestructura i en l'app, restaurant la seva funcionalitat en local.",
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
      body: "M’interessen els productes pensats amb cura, els sistemes útils, les interfícies netes i aquella feina que et continua ensenyant coses.",
    },
    game: {
      kicker: "",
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
