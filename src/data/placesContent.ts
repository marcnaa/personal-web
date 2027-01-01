import type { Language } from "./siteContent";

type PlacesContent = {
  kicker: string;
  headline: string;
  body: string;
  /** What Jibo says to the guest. It speaks Spanish and English, so in Catalan it is in Spanish. */
  greeting: string;
  steps: Array<{ label: string; text: string }>;
};

// A proof of concept. The greeting is the one in Jibo Harness, with an example of a room.
export const placesContent: Record<Language, PlacesContent> = {
  en: {
    kicker: "Proof of concept",
    headline: "Jibo in a hotel room",
    body: "Jibo has 19 modes, for places such as a home, a classroom or a museum. I made the hotel one to see what it would be like to have a Jibo in the room.",
    greeting: "You’re in room 204. And I’m Jibo, your roommate.",
    steps: [
      {
        label: "On arrival",
        text: "The screen asks the guest to touch it, in Spanish and English by turns. Jibo wakes up, welcomes them in the language they touched and asks their name.",
      },
      {
        label: "During the stay",
        text: "It answers questions about the hotel and the city with what it has been told in the app, such as the breakfast times or the Wi-Fi. For towels or a taxi, it explains how to reach reception.",
      },
      {
        label: "On leaving",
        text: "The room is prepared for the next guest from the app. Jibo forgets the name and hides the photos.",
      },
    ],
  },
  es: {
    kicker: "Prueba de concepto",
    headline: "Jibo en la habitación de un hotel",
    body: "Jibo tiene 19 modos, para sitios como una casa, un aula o un museo. El de hotel lo he hecho para ver cómo sería tener un Jibo en la habitación.",
    greeting: "Estás en la habitación 204. Y yo soy Jibo, tu compañero de habitación.",
    steps: [
      {
        label: "Al llegar",
        text: "La pantalla pide al huésped que la toque, en español y en inglés por turnos. Jibo se despierta, le da la bienvenida en el idioma que ha tocado y le pregunta cómo se llama.",
      },
      {
        label: "Durante la estancia",
        text: "Contesta sobre el hotel y la ciudad con lo que le han contado en la app, como el horario del desayuno o el wifi. Para pedir toallas o un taxi, explica cómo avisar a recepción.",
      },
      {
        label: "Al irse",
        text: "Desde la app se prepara la habitación para el siguiente. Jibo olvida el nombre y esconde las fotos.",
      },
    ],
  },
  ca: {
    kicker: "Prova de concepte",
    headline: "En Jibo a l’habitació d’un hotel",
    body: "En Jibo té 19 modes, per a llocs com una casa, una aula o un museu. El d’hotel l’he fet per veure com seria tenir un Jibo a l’habitació.",
    greeting: "Estás en la habitación 204. Y yo soy Jibo, tu compañero de habitación.",
    steps: [
      {
        label: "En arribar",
        text: "La pantalla demana a l’hoste que la toqui, en castellà i en anglès per torns. En Jibo es desperta, li dona la benvinguda en l’idioma que ha tocat i li pregunta com es diu.",
      },
      {
        label: "Durant l’estada",
        text: "Contesta sobre l’hotel i la ciutat amb el que li han explicat a l’app, com l’horari de l’esmorzar o el wifi. Per demanar tovalloles o un taxi, explica com avisar recepció.",
      },
      {
        label: "En marxar",
        text: "Des de l’app es prepara l’habitació per al següent. En Jibo oblida el nom i amaga les fotos.",
      },
    ],
  },
};
