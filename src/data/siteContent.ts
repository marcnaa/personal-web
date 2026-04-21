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
};

export type SiteContent = {
  languageLabel: string;
  socialAriaLabel: string;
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
    portraitNote: string;
    aiNoteTitle: string;
    aiNoteText: string;
  };
  timeline: {
    kicker: string;
    headline: string;
    moments: TimelineMoment[];
  };
  life: {
    noteKicker: string;
    noteHeadline: string;
    noteBody: string;
    counterKicker: string;
    counterAriaLabel: string;
    yearsLabel: string;
    daysLabel: string;
    hoursLabel: string;
    minutesLabel: string;
    secondsLabel: string;
    counterHeadline: string;
    counterBody: string;
    sinceLabel: string;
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
  contact: {
    kicker: string;
    headline: string;
    body: string;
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

export const siteContent: Record<Language, SiteContent> = {
  en: {
    languageLabel: "Language",
    socialAriaLabel: "Contact links",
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
      portraitNote: "curiosity, still intact",
      aiNoteTitle: "AI test",
      aiNoteText:
        "Generated while testing image models. I asked for a more appropriate, professional LinkedIn version.",
    },
    timeline: {
      kicker: "From curiosity to craft",
      headline: "Not a CV timeline. More like a trail of things I could not stop looking into.",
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
          note: "My uncle borrowed two robots from the company he worked with so I could meet them. I still want a Jibo at home one day.",
          caption: "robot obsession",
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
          note: "That curiosity started turning into real work. Building for users made it all feel concrete.",
          caption: "started building",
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
      ],
    },
    life: {
      noteKicker: "Still collecting",
      noteHeadline: "This trail is not finished.",
      noteBody:
        "I will keep adding the small moments that explain how I got here: things I opened, tried, broke, fixed and kept thinking about.",
      counterKicker: "About",
      counterAriaLabel: "Time Marc has been alive",
      yearsLabel: "years",
      daysLabel: "days",
      hoursLabel: "hours",
      minutesLabel: "minutes",
      secondsLabel: "seconds",
      counterHeadline: "Learning, building, and counting.",
      counterBody: "More or less this much time being curious.",
      sinceLabel: "Since October 29, 2007.",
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
    contact: {
      kicker: "Contact",
      headline: "Still learning, still building, still curious.",
      body: "I am interested in thoughtful products, useful systems, clean interfaces and the kind of work that keeps revealing new things.",
    },
  },
  es: {
    languageLabel: "Idioma",
    socialAriaLabel: "Enlaces de contacto",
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
      portraitNote: "curiosidad intacta",
      aiNoteTitle: "Prueba con IA",
      aiNoteText:
        "La generé probando modelos de imagen. Le pedí una versión más apropiada y profesional para LinkedIn.",
    },
    timeline: {
      kicker: "De la curiosidad al oficio",
      headline: "No es una cronología de CV. Es más bien un rastro de cosas que no podía dejar de investigar.",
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
          note: "Mi tío consiguió que le prestaran dos robots de la empresa donde trabajaba para que pudiera conocerlos. A día de hoy todavía quiero tener un Jibo en casa.",
          caption: "obsesión con robots",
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
          note: "Esa curiosidad empezó a convertirse en trabajo real. Construir para usuarios hizo que todo se sintiera más concreto.",
          caption: "empezando a construir",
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
      ],
    },
    life: {
      noteKicker: "Todavía recopilando",
      noteHeadline: "Esta historia no está cerrada.",
      noteBody:
        "Iré añadiendo los momentos pequeños que explican cómo he llegado hasta aquí: cosas que abrí, probé, rompí, arreglé y seguí pensando.",
      counterKicker: "Más o menos",
      counterAriaLabel: "Tiempo que Marc lleva vivo",
      yearsLabel: "años",
      daysLabel: "días",
      hoursLabel: "horas",
      minutesLabel: "minutos",
      secondsLabel: "segundos",
      counterHeadline: "Aprendiendo, construyendo y contando.",
      counterBody: "Más o menos todo este tiempo teniendo curiosidad.",
      sinceLabel: "Desde el 29 de octubre de 2007.",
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
    contact: {
      kicker: "Contacto",
      headline: "Sigo aprendiendo, sigo construyendo, sigo teniendo curiosidad.",
      body: "Me interesan los productos pensados con cuidado, los sistemas útiles, las interfaces limpias y el tipo de trabajo que te sigue enseñando cosas.",
    },
  },
  ca: {
    languageLabel: "Idioma",
    socialAriaLabel: "Enllaços de contacte",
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
      portraitNote: "curiositat intacta",
      aiNoteTitle: "Prova amb IA",
      aiNoteText:
        "La vaig generar provant models d’imatge. Li vaig demanar una versió més adequada i professional per a LinkedIn.",
    },
    timeline: {
      kicker: "De la curiositat a l’ofici",
      headline: "No és una cronologia de CV. És més aviat un rastre de coses que no podia deixar d’investigar.",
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
          note: "El meu tiet va aconseguir que li deixessin dos robots de l’empresa on treballava perquè els pogués conèixer. Encara avui vull tenir un Jibo a casa.",
          caption: "obsessió pels robots",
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
          note: "Aquella curiositat va començar a convertir-se en feina real. Construir per a usuaris va fer que tot fos més concret.",
          caption: "començant a construir",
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
      ],
    },
    life: {
      noteKicker: "Encara recopilant",
      noteHeadline: "Aquesta història no està tancada.",
      noteBody:
        "Aniré afegint els petits moments que expliquen com he arribat fins aquí: coses que vaig obrir, provar, trencar, arreglar i continuar pensant.",
      counterKicker: "Més o menys",
      counterAriaLabel: "Temps que en Marc porta viu",
      yearsLabel: "anys",
      daysLabel: "dies",
      hoursLabel: "hores",
      minutesLabel: "minuts",
      secondsLabel: "segons",
      counterHeadline: "Aprenent, construint i comptant.",
      counterBody: "Més o menys tot aquest temps tenint curiositat.",
      sinceLabel: "Des del 29 d’octubre de 2007.",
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
    contact: {
      kicker: "Contacte",
      headline: "Continuo aprenent, continuo construint, continuo tenint curiositat.",
      body: "M’interessen els productes pensats amb cura, els sistemes útils, les interfícies netes i aquella feina que et continua ensenyant coses.",
    },
  },
};
