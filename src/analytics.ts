import { analyticsId } from "./data/analytics";

type Choice = "accepted" | "rejected";

const KEY = "cookies";
/** The choice is asked again after a year. */
const LASTS_MS = 365 * 24 * 60 * 60 * 1000;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function getChoice(): Choice | null {
  try {
    const { choice, at } = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return (choice === "accepted" || choice === "rejected") && Date.now() - at < LASTS_MS ? choice : null;
  } catch {
    return null;
  }
}

export function setChoice(choice: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Private mode: it holds for this visit, and is asked again in the next one.
  }
  if (choice === "accepted") {
    startAnalytics();
  } else {
    stopAnalytics();
  }
}

// Google's script only understands the arguments object itself, not an array.
function gtag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

let isStarted = false;

/** Nothing is asked of Google before this, and this only runs after somebody accepts. */
export function startAnalytics() {
  if (!analyticsId || isStarted) {
    return;
  }
  isStarted = true;

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  const isContainer = analyticsId.startsWith("GTM-");
  if (isContainer) {
    window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  } else {
    gtag("js", new Date());
    gtag("config", analyticsId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/${isContainer ? "gtm.js" : "gtag/js"}?id=${analyticsId}`;
  document.head.append(script);

  // Who goes on to LinkedIn, GitHub or the email.
  document.addEventListener("click", ({ target }) => {
    const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[rel~="me"]') : null;
    const method = link?.textContent?.trim();
    if (method && isContainer) {
      window.dataLayer!.push({ event: "contact", method });
    } else if (method) {
      gtag("event", "contact", { method });
    }
  });
}

function stopAnalytics() {
  const names = document.cookie
    .split("; ")
    .map((cookie) => cookie.split("=")[0])
    .filter((name) => /^_ga(_|$)/.test(name));
  const domain = location.hostname.replace(/^www\./, "");
  for (const name of names) {
    for (const where of ["", `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; max-age=0; path=/${where}`;
    }
  }
  // The only sure way of taking out a script that is already running.
  if (isStarted) {
    location.reload();
  }
}
