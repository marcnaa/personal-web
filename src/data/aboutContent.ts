import type { PageId } from "../routes";
import type { Language } from "./siteContent";

type Work = { title: string; tech: string; text: string; page?: PageId; post?: string; href?: string; cta: string };

type AboutContent = {
  kicker: string;
  headline: string;
  lede: string;
  workHeadline: string;
  work: Work[];
  toolsHeadline: string;
  tools: Array<{ label: string; items: string[] }>;
  contactHeadline: string;
  contact: string;
  /** From the home page. */
  linkLabel: string;
};

export const aboutContent: Record<Language, AboutContent> = {
  en: {
    kicker: "About me",
    headline: "Marc Noguera, software engineer.",
    lede: "I’m from Igualada, near Barcelona. I’ve worked at Nemeda since 2024, when I joined at 16. I make AI agents, apps and, in my own time, software for robots.",
    workHeadline: "What I work on",
    work: [
      {
        title: "Computer Buddy",
        tech: "Nemeda",
        text: "An AI agent that gets tasks done on your computer with the same apps, files and websites you use. I work on how it controls the operating system and on the infrastructure it runs on.",
        href: "https://computerbuddy.ai",
        cta: "computerbuddy.ai",
      },
      {
        title: "Jibo Harness",
        tech: "Go, Swift, JavaScript",
        text: "New software for Jibo, a social robot whose servers closed. It includes the program that runs on the robot, 22 rewritten skills, an iPhone app and a server.",
        page: "jibo",
        cta: "How Jibo Harness works",
      },
      {
        title: "A TTS for a 2014 chip",
        tech: "C, Python",
        text: "A 27 MB voice model that speaks Spanish and English inside Jibo, without the internet. I trained it, and it starts talking in about half a second with short sentences.",
        post: "jibo-voice",
        cta: "How I made the voice",
      },
      {
        title: "Local models",
        tech: "vLLM, SGLang",
        text: "I run open models myself, measure how they perform on different machines and test how to serve one to many people at once.",
        page: "story",
        cta: "My story",
      },
    ],
    toolsHeadline: "What I work with",
    tools: [
      { label: "Languages", items: ["Swift", "TypeScript", "Python", "Go"] },
      { label: "Apps and web", items: ["SwiftUI", "React"] },
      { label: "AI", items: ["Agents and computer use", "vLLM", "SGLang", "Text-to-speech"] },
      { label: "I speak", items: ["Catalan", "Spanish", "English"] },
    ],
    contactHeadline: "Contact",
    contact: "If you’re working on apps, web, AI or robots and want to talk about it, send me a message.",
    linkLabel: "More about me",
  },
  es: {
    kicker: "Sobre mí",
    headline: "Marc Noguera, software engineer.",
    lede: "Soy de Igualada, cerca de Barcelona. Trabajo en Nemeda desde 2024, cuando entré con 16 años. Hago agentes de IA, apps y, en mi tiempo libre, software para robots.",
    workHeadline: "En qué trabajo",
    work: [
      {
        title: "Computer Buddy",
        tech: "Nemeda",
        text: "Un agente de IA que hace tareas en tu ordenador con las mismas aplicaciones, archivos y webs que usas tú. Me dedico a cómo maneja el sistema operativo y a la infraestructura donde se ejecuta.",
        href: "https://computerbuddy.ai",
        cta: "computerbuddy.ai",
      },
      {
        title: "Jibo Harness",
        tech: "Go, Swift, JavaScript",
        text: "Software nuevo para Jibo, un robot social que se quedó sin servidores. Incluye el programa que corre en el robot, 22 skills reescritas, una app para iPhone y un servidor.",
        page: "jibo",
        cta: "Cómo funciona Jibo Harness",
      },
      {
        title: "Un TTS para un chip de 2014",
        tech: "C, Python",
        text: "Un modelo de voz de 27 MB que habla español e inglés dentro de Jibo, sin internet. Lo he entrenado yo, y con frases cortas empieza a hablar en medio segundo.",
        post: "jibo-voice",
        cta: "Cómo hice la voz",
      },
      {
        title: "Modelos en local",
        tech: "vLLM, SGLang",
        text: "Ejecuto modelos abiertos por mi cuenta, mido cómo rinden en distintas máquinas y pruebo cómo servir uno a muchas personas a la vez.",
        page: "story",
        cta: "Mi historia",
      },
    ],
    toolsHeadline: "Con qué trabajo",
    tools: [
      { label: "Lenguajes", items: ["Swift", "TypeScript", "Python", "Go"] },
      { label: "Apps y web", items: ["SwiftUI", "React"] },
      { label: "IA", items: ["Agentes y computer use", "vLLM", "SGLang", "Síntesis de voz (TTS)"] },
      { label: "Hablo", items: ["Catalán", "Castellano", "Inglés"] },
    ],
    contactHeadline: "Contacto",
    contact: "Si trabajas en apps, web, IA o robots y quieres comentarlo, mándame un mensaje.",
    linkLabel: "Más sobre mí",
  },
  ca: {
    kicker: "Sobre mi",
    headline: "Marc Noguera, enginyer de software.",
    lede: "Soc d’Igualada, a prop de Barcelona. Treballo a Nemeda des del 2024, quan hi vaig entrar amb 16 anys. Faig agents d’IA, apps i, en el meu temps lliure, programari per a robots.",
    workHeadline: "En què treballo",
    work: [
      {
        title: "Computer Buddy",
        tech: "Nemeda",
        text: "Un agent d’IA que fa tasques al teu ordinador amb les mateixes aplicacions, fitxers i webs que fas servir tu. Em dedico a com controla el sistema operatiu i a la infraestructura on s’executa.",
        href: "https://computerbuddy.ai",
        cta: "computerbuddy.ai",
      },
      {
        title: "Jibo Harness",
        tech: "Go, Swift, JavaScript",
        text: "Programari nou per a en Jibo, un robot social que es va quedar sense servidors. Inclou el programa que corre al robot, 22 skills reescrites, una app per a iPhone i un servidor.",
        page: "jibo",
        cta: "Com funciona Jibo Harness",
      },
      {
        title: "Un TTS per a un xip del 2014",
        tech: "C, Python",
        text: "Un model de veu de 27 MB que parla castellà i anglès dins d’en Jibo, sense internet. L’he entrenat jo, i amb frases curtes comença a parlar en mig segon.",
        post: "jibo-voice",
        cta: "Com vaig fer la veu",
      },
      {
        title: "Models en local",
        tech: "vLLM, SGLang",
        text: "Executo models oberts pel meu compte, mesuro com rendeixen en diferents màquines i provo com servir-ne un a moltes persones alhora.",
        page: "story",
        cta: "La meva història",
      },
    ],
    toolsHeadline: "Amb què treballo",
    tools: [
      { label: "Llenguatges", items: ["Swift", "TypeScript", "Python", "Go"] },
      { label: "Apps i web", items: ["SwiftUI", "React"] },
      { label: "IA", items: ["Agents i computer use", "vLLM", "SGLang", "Síntesi de veu (TTS)"] },
      { label: "Parlo", items: ["Català", "Castellà", "Anglès"] },
    ],
    contactHeadline: "Contacte",
    contact: "Si treballes en apps, web, IA o robots i vols comentar-ho, envia’m un missatge.",
    linkLabel: "Més sobre mi",
  },
};
