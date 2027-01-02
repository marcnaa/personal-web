import type { Language } from "./siteContent";

type Section = {
  title: string;
  text: string[];
  /** Only true, and only shown, while Google Analytics is on: the whole section, or one more paragraph. */
  needsAnalytics?: boolean;
  analyticsText?: string;
};

type PrivacyContent = { headline: string; updated: string; sections: Section[] };

export const PRIVACY_EMAIL = "marc.noguera@nemeda.io";

// It has to say what the site really does: change it along with the code.
export const privacyContent: Record<Language, PrivacyContent> = {
  en: {
    headline: "Privacy and cookies",
    updated: "Updated on January 2, 2027",
    sections: [
      {
        title: "Who is responsible",
        text: [`Marc Noguera, for this site, marcnoguera.dev. You can write to me at ${PRIVACY_EMAIL}.`],
      },
      {
        title: "Google Analytics, only if you accept",
        needsAnalytics: true,
        text: [
          "It tells me which pages are read, from which site and rough area people arrive, with what kind of device, and whether they go on to my LinkedIn, GitHub or email. I use it to decide what to write and improve. The legal basis is your consent.",
          "It saves two cookies, _ga and one that begins with _ga_, which last up to 2 years and tell visits apart. The details of each visit are deleted after 2 months. The advertising features are turned off.",
          "The provider is Google Ireland, which may process data in the United States. Until you accept, this site asks nothing of Google.",
        ],
      },
      {
        title: "What stays in your browser",
        analyticsText: "Your choice about cookies is saved there too.",
        text: [
          "The language you pick and your best score in the goat game. They are needed for the site to work as you left it, and they are not sent to me.",
        ],
      },
      {
        title: "Spotify",
        text: ["When you open a record on the shelf, Spotify’s player loads, and it may use its own cookies. It does not load before that."],
      },
      {
        title: "Hosting",
        text: ["The site is hosted on Vercel and goes through Cloudflare. To deliver the pages and protect them, both process your IP address."],
      },
      {
        title: "Your rights",
        analyticsText: "You can change what you chose about cookies whenever you like, with the button below.",
        text: [
          "You can write to me to see, correct or delete your data, or to object to its use. If you think I have not handled it well, you can complain to the Spanish Data Protection Agency, at aepd.es.",
        ],
      },
    ],
  },
  es: {
    headline: "Privacidad y cookies",
    updated: "Actualizado el 2 de enero de 2027",
    sections: [
      {
        title: "Quién es el responsable",
        text: [`Marc Noguera, de esta web, marcnoguera.dev. Puedes escribirme a ${PRIVACY_EMAIL}.`],
      },
      {
        title: "Google Analytics, solo si aceptas",
        needsAnalytics: true,
        text: [
          "Me dice qué páginas se leen, desde qué web y zona aproximada llega la gente, con qué tipo de dispositivo y si luego va a mi LinkedIn, mi GitHub o mi correo. Lo uso para decidir qué escribir y qué mejorar. La base legal es tu consentimiento.",
          "Guarda dos cookies, _ga y otra que empieza por _ga_, que duran hasta 2 años y sirven para distinguir las visitas. Los detalles de cada visita se borran a los 2 meses. Las funciones de publicidad están desactivadas.",
          "El proveedor es Google Ireland, que puede tratar datos en Estados Unidos. Hasta que no aceptas, esta web no pide nada a Google.",
        ],
      },
      {
        title: "Lo que se queda en tu navegador",
        analyticsText: "También se guarda ahí lo que eliges sobre las cookies.",
        text: [
          "El idioma que eliges y tu mejor puntuación en el juego de la cabra. Hacen falta para que la web funcione como la dejaste, y no se me envían.",
        ],
      },
      {
        title: "Spotify",
        text: ["Cuando abres un disco de la estantería se carga el reproductor de Spotify, que puede usar sus propias cookies. Antes de eso no se carga."],
      },
      {
        title: "Alojamiento",
        text: ["La web está alojada en Vercel y pasa por Cloudflare. Para entregar las páginas y protegerlas, los dos tratan tu dirección IP."],
      },
      {
        title: "Tus derechos",
        analyticsText: "Puedes cambiar lo que elegiste sobre las cookies cuando quieras, con el botón de abajo.",
        text: [
          "Puedes escribirme para ver, corregir o borrar tus datos, o para oponerte a que se usen. Si crees que no lo he hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos, en aepd.es.",
        ],
      },
    ],
  },
  ca: {
    headline: "Privacitat i galetes",
    updated: "Actualitzat el 2 de gener del 2027",
    sections: [
      {
        title: "Qui n’és el responsable",
        text: [`Marc Noguera, d’aquest web, marcnoguera.dev. Em pots escriure a ${PRIVACY_EMAIL}.`],
      },
      {
        title: "Google Analytics, només si acceptes",
        needsAnalytics: true,
        text: [
          "Em diu quines pàgines es llegeixen, des de quin web i zona aproximada arriba la gent, amb quin tipus de dispositiu i si després va al meu LinkedIn, al meu GitHub o al meu correu. Ho faig servir per decidir què escriure i què millorar. La base legal és el teu consentiment.",
          "Desa dues galetes, _ga i una altra que comença per _ga_, que duren fins a 2 anys i serveixen per distingir les visites. Els detalls de cada visita s’esborren al cap de 2 mesos. Les funcions de publicitat estan desactivades.",
          "El proveïdor és Google Ireland, que pot tractar dades als Estats Units. Fins que no acceptes, aquest web no demana res a Google.",
        ],
      },
      {
        title: "El que es queda al teu navegador",
        analyticsText: "També s’hi desa el que tries sobre les galetes.",
        text: [
          "L’idioma que tries i la teva millor puntuació al joc de la cabra. Fan falta perquè el web funcioni com el vas deixar, i no se m’envien.",
        ],
      },
      {
        title: "Spotify",
        text: ["Quan obres un disc de la prestatgeria es carrega el reproductor de Spotify, que pot fer servir les seves galetes. Abans d’això no es carrega."],
      },
      {
        title: "Allotjament",
        text: ["El web està allotjat a Vercel i passa per Cloudflare. Per lliurar les pàgines i protegir-les, tots dos tracten la teva adreça IP."],
      },
      {
        title: "Els teus drets",
        analyticsText: "Pots canviar el que vas triar sobre les galetes quan vulguis, amb el botó de sota.",
        text: [
          "Em pots escriure per veure, corregir o esborrar les teves dades, o per oposar-te que es facin servir. Si creus que no ho he fet bé, pots reclamar davant l’Agència Espanyola de Protecció de Dades, a aepd.es.",
        ],
      },
    ],
  },
};
