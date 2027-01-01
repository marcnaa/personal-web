import type { Language } from "./siteContent";

type Box = { title: string; text: string };

type ToolsMapContent = {
  label: string;
  heard: Box;
  fixed: Box;
  yes: string;
  no: string;
  model: Box;
  calls: string;
  toolsLabel: string;
  tools: Array<Box & { names: string[]; then: string }>;
  voice: Box;
};

const actionNames = ["jibo_dance", "jibo_set_timer", "jibo_play_scene", "jibo_look_at", "jibo_stock"];
const ownNames = ["weather_forecast", "jibo_quiet"];
const pluginNames = ["HassTurnOff", "scene_run"];

export const toolsMapContent: Record<Language, ToolsMapContent> = {
  en: {
    label:
      "Diagram: a fixed order starts an action on Jibo directly. Any other sentence goes to the language model, which can call Jibo’s actions, the harness’s own tools and the plugins before answering aloud",
    heard: { title: "The sentence", text: "As text, with the speaker’s name if Jibo recognizes them" },
    fixed: { title: "Is it a fixed order?", text: "“Stop”, “turn it up”. If so, the action starts without the model" },
    yes: "yes",
    no: "no",
    model: { title: "Language model", text: "Gets Jibo’s character, the place, the plugins’ instructions and the list of tools" },
    calls: "calls and results, up to 3 rounds",
    toolsLabel: "Tools",
    tools: [
      { title: "Jibo’s actions", text: "41, on the robot", names: actionNames, then: "The skill carries on by itself and the turn ends." },
      { title: "The harness’s own", text: "Weather and quiet time", names: ownNames, then: "The result goes back to the model." },
      { title: "Plugins", text: "MCP servers, at home or outside", names: pluginNames, then: "The result goes back to the model." },
    ],
    voice: { title: "Voice and gestures", text: "Sentence by sentence, while the model writes" },
  },
  es: {
    label:
      "Esquema: una orden fija inicia una acción de Jibo directamente. Cualquier otra frase va al modelo de lenguaje, que puede llamar a las acciones de Jibo, a las herramientas del harness y a los plugins antes de contestar en voz alta",
    heard: { title: "La frase", text: "En texto, con el nombre de quien habla si Jibo lo reconoce" },
    fixed: { title: "¿Es una orden fija?", text: "«Para», «sube el volumen». Si lo es, la acción empieza sin el modelo" },
    yes: "sí",
    no: "no",
    model: { title: "Modelo de lenguaje", text: "Recibe el carácter de Jibo, el lugar, las instrucciones de los plugins y la lista de herramientas" },
    calls: "llamadas y resultados, hasta 3 rondas",
    toolsLabel: "Herramientas",
    tools: [
      { title: "Acciones de Jibo", text: "41, en el robot", names: actionNames, then: "La skill sigue ella sola y el turno acaba." },
      { title: "Del propio harness", text: "El tiempo y el silencio", names: ownNames, then: "El resultado vuelve al modelo." },
      { title: "Plugins", text: "Servidores MCP, en casa o fuera", names: pluginNames, then: "El resultado vuelve al modelo." },
    ],
    voice: { title: "Voz y gestos", text: "Frase a frase, mientras el modelo escribe" },
  },
  ca: {
    label:
      "Esquema: una ordre fixa inicia una acció d’en Jibo directament. Qualsevol altra frase va al model de llenguatge, que pot cridar les accions d’en Jibo, les eines del harness i els plugins abans de contestar en veu alta",
    heard: { title: "La frase", text: "En text, amb el nom de qui parla si en Jibo el reconeix" },
    fixed: { title: "És una ordre fixa?", text: "«Para», «sube el volumen». Si ho és, l’acció comença sense el model" },
    yes: "sí",
    no: "no",
    model: { title: "Model de llenguatge", text: "Rep el caràcter d’en Jibo, el lloc, les instruccions dels plugins i la llista d’eines" },
    calls: "crides i resultats, fins a 3 rondes",
    toolsLabel: "Eines",
    tools: [
      { title: "Accions d’en Jibo", text: "41, al robot", names: actionNames, then: "La skill continua sola i el torn s’acaba." },
      { title: "Del mateix harness", text: "El temps i el silenci", names: ownNames, then: "El resultat torna al model." },
      { title: "Plugins", text: "Servidors MCP, a casa o fora", names: pluginNames, then: "El resultat torna al model." },
    ],
    voice: { title: "Veu i gestos", text: "Frase a frase, mentre el model escriu" },
  },
};
