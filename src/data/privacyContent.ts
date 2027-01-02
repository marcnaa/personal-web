import type { Language } from "./siteContent";

type PrivacyContent = { headline: string; updated: string; sections: Array<{ title: string; text: string[] }> };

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
        title: "Counting visits",
        text: [
          "I use Vercel Web Analytics, which does not use cookies. For each page view it may keep the time, the address of the page, the site you came from, the country, region and city, and the type of device, browser and system.",
          "It tells visits apart with a code made from the request, which is discarded after 24 hours, so it cannot follow you on other sites. I only see totals, and use them to decide what to write and improve. The legal basis is my legitimate interest in knowing whether the site is useful.",
        ],
      },
      {
        title: "What stays in your browser",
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
        title: "Contar las visitas",
        text: [
          "Uso Vercel Web Analytics, que no utiliza cookies. De cada página vista puede guardar la hora, la dirección de la página, la web de la que vienes, el país, la región y la ciudad, y el tipo de dispositivo, navegador y sistema.",
          "Distingue las visitas con un código creado a partir de la petición, que se descarta a las 24 horas, así que no puede seguirte por otras webs. Yo solo veo totales, y los uso para decidir qué escribir y qué mejorar. La base legal es mi interés legítimo en saber si la web es útil.",
        ],
      },
      {
        title: "Lo que se queda en tu navegador",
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
        title: "Comptar les visites",
        text: [
          "Faig servir Vercel Web Analytics, que no utilitza galetes. De cada pàgina vista pot desar l’hora, l’adreça de la pàgina, el web d’on vens, el país, la regió i la ciutat, i el tipus de dispositiu, navegador i sistema.",
          "Distingeix les visites amb un codi creat a partir de la petició, que es descarta al cap de 24 hores, de manera que no et pot seguir per altres webs. Jo només veig totals, i els faig servir per decidir què escriure i què millorar. La base legal és el meu interès legítim a saber si el web és útil.",
        ],
      },
      {
        title: "El que es queda al teu navegador",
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
        text: [
          "Em pots escriure per veure, corregir o esborrar les teves dades, o per oposar-te que es facin servir. Si creus que no ho he fet bé, pots reclamar davant l’Agència Espanyola de Protecció de Dades, a aepd.es.",
        ],
      },
    ],
  },
};
