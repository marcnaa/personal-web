import type { Language } from "./siteContent";

/**
 * The Tag Manager container ("GTM-…"), which needs a Google Analytics tag inside to measure anything,
 * or the measurement ID of Google Analytics itself ("G-…"). With null nothing is measured or asked,
 * and the privacy page does not mention it. Off until the container, GTM-M6ZP8RW2, has its tag.
 */
const measurementId: string | null = null;

/** VITE_GA_ID takes its place to try it out without touching the real figures. */
export const analyticsId: string | null = import.meta.env.VITE_GA_ID || measurementId;

type CookieContent = {
  ariaLabel: string;
  text: string;
  more: string;
  /** Both look the same: refusing has to be as easy as accepting. */
  accept: string;
  reject: string;
  settings: string;
};

export const cookieContent: Record<Language, CookieContent> = {
  en: {
    ariaLabel: "Cookies",
    text: "I use Google Analytics to know which pages people read and where they come from. It only starts if you accept.",
    more: "More about cookies",
    accept: "Accept",
    reject: "Reject",
    settings: "Change cookies",
  },
  es: {
    ariaLabel: "Cookies",
    text: "Uso Google Analytics para saber qué páginas se leen y desde dónde llega la gente. Solo se activa si aceptas.",
    more: "Más sobre las cookies",
    accept: "Aceptar",
    reject: "Rechazar",
    settings: "Cambiar cookies",
  },
  ca: {
    ariaLabel: "Galetes",
    text: "Faig servir Google Analytics per saber quines pàgines es llegeixen i des d’on arriba la gent. Només s’activa si acceptes.",
    more: "Més sobre les galetes",
    accept: "Acceptar",
    reject: "Rebutjar",
    settings: "Canviar galetes",
  },
};
