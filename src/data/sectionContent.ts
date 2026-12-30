import type { Language } from "./siteContent";

export type SketchName =
  | "buddy"
  | "chip"
  | "queue"
  | "desk"
  | "open";

/** Set to a recording in /public (about 15 s, muted) and it replaces the drawing on the home page. */
export const buddyDemo: { src: string; poster?: string } | null = null;

/** Album ids from the shelf in siteContent.ts. */
export const listeningToAlbumId = "you-seem-pretty-sad";
/** Set to the last record bought to feature it at the top of the music page. */
export const latestRecordId: string | null = null;

export const links = {
  buddy: "https://computerbuddy.ai",
};

type TitleText = { title: string; text: string };

export type SectionContent = {
  building: {
    kicker: string;
    title: string;
    tagline: string;
    body: string[];
    task: string;
    done: string;
    demoLabel: string;
    areas: TitleText[];
  };
  now: {
    kicker: string;
    headline: string;
    updated: string;
    items: Array<{ label: string; text: string }>;
    listeningLabel: string;
  };
  beyond: {
    kicker: string;
    headline: string;
    jibo: TitleText & { cta: string };
    uses: TitleText & { cta: string };
  };
  latestRecordLabel: string;
  uses: {
    kicker: string;
    headline: string;
    body: string;
    hardwareLabel: string;
    hardware: Array<{ name: string; spec?: string; use: string }>;
    toolsLabel: string;
    tools: Array<{ label: string; items: string[] }>;
  };
  jibo: {
    kicker: string;
    headline: string;
    lede: string;
    storyHeadline: string;
    thenDate: string;
    thenText: string;
    thenCaption: string;
    nowDate: string;
    nowText: string[];
    nowCaption: string;
    voice: {
      kicker: string;
      headline: string;
      body: string[];
      specs: Array<{ label: string; value: string; detail?: string }>;
      choicesHeadline: string;
      choices: TitleText[];
    };
    how: {
      kicker: string;
      headline: string;
      steps: TitleText[];
      mapLabel: string;
      phone: TitleText;
      robotLabel: string;
      robotParts: TitleText[];
      listeners: TitleText[];
      or: string;
      model: TitleText;
    };
    partsHeadline: string;
    parts: Array<TitleText & { tech: string }>;
    disclaimer: string;
  };
};

export const sectionContent: Record<Language, SectionContent> = {
  en: {
    building: {
      kicker: "Currently building",
      title: "Computer Buddy",
      tagline: "An AI agent that uses your computer.",
      body: [
        "Computer Buddy gets tasks done on your computer with the same apps, files and websites you use. It’s the product I work on at Nemeda.",
        "I work on how the agent controls the operating system and on the infrastructure it runs on.",
      ],
      task: "“Put this invoice in the spreadsheet.”",
      done: "Done",
      demoLabel: "Drawing of an AI cursor copying an invoice into a spreadsheet",
      areas: [
        { title: "Computer Use", text: "The agent works with apps, files and browsers." },
        { title: "Agent Infrastructure", text: "Isolated environments, virtual machines and tasks in the cloud." },
        { title: "Local AI", text: "Tests with open models and inference optimization." },
        { title: "Cross-platform", text: "The same product on macOS and Windows." },
      ],
    },
    now: {
      kicker: "Now",
      headline: "What I’m working on now.",
      updated: "Last updated December 2026",
      items: [
        { label: "Building", text: "Computer Buddy, AI agents that work across applications and computers." },
        { label: "Experimenting with", text: "Open-weight language models on NVIDIA Blackwell and Apple Silicon." },
        { label: "Learning", text: "Model fine-tuning, inference optimization and agent evaluation." },
        { label: "In my own time", text: "Jibo Harness and home automation." },
      ],
      listeningLabel: "Listening to",
    },
    beyond: {
      kicker: "Outside work",
      headline: "Music, Jibo and my setup.",
      jibo: {
        title: "Jibo Harness",
        text: "I met Jibo when I was ten. Now I have one, and I’m making its software, its voice, its app and its server.",
        cta: "See how it works",
      },
      uses: { title: "My setup", text: "The hardware and tools I use.", cta: "See the list" },
    },
    latestRecordLabel: "Latest addition",
    uses: {
      kicker: "Uses",
      headline: "My setup.",
      body: "The hardware and tools I use, and what for.",
      hardwareLabel: "Hardware",
      hardware: [
        { name: "MacBook Pro M6", spec: "32 GB", use: "Everyday development" },
        { name: "iPhone Duo", use: "Trying out apps and experiences" },
        { name: "AirPods Pro 3", use: "Music and meetings" },
        { name: "Sony WH-1000XM5", use: "Music and meetings" },
        { name: "Meta Quest 2", use: "VR experiments" },
        { name: "Jibo", use: "Robotics" },
      ],
      toolsLabel: "Tools",
      tools: [
        {
          label: "Writing code",
          items: ["Xcode", "Swift", "React", "Python"],
        },
        {
          label: "Running models",
          items: ["LM Studio", "vLLM", "SGLang"],
        },
        {
          label: "Deploying",
          items: ["AWS", "Cloudflare"],
        },
      ],
    },
    jibo: {
      kicker: "Personal project",
      headline: "Jibo Harness",
      lede: "Jibo is a social robot that stopped talking when its servers shut down. I’ve built the software, the voice model, the iPhone app and the server that make it work again.",
      storyHeadline: "Eight years later, we meet again.",
      thenDate: "June 12, 2018",
      thenText: "I was ten. My uncle borrowed two robots, Nao and Jibo, from the company he worked with so I could meet them.",
      thenCaption: "2018",
      nowDate: "June 2026",
      nowText: [
        "I got a Jibo of my own. The company that made it had closed and, without its servers, the robot could no longer hold a conversation.",
        "I started Jibo Harness to replace what was missing with my own software.",
      ],
      nowCaption: "2026",
      voice: {
        kicker: "The voice",
        headline: "A voice model made for Jibo’s processor",
        body: [
          "Jibo runs on an NVIDIA Tegra K1: four 32-bit ARM Cortex-A15 cores and 2 GB of memory, shared with its face, motors and camera.",
          "I designed and trained a model that fits there and generates speech on the robot itself, in Spanish and English. It has 13.7 million parameters. Qwen3-TTS, the open model I used as its teacher, has around 600 million.",
        ],
        specs: [
          { label: "Parameters", value: "13,658,120" },
          { label: "Text encoder", value: "1.37 M", detail: "6 blocks" },
          { label: "Length, pitch and loudness", value: "0.94 M", detail: "4 blocks, flow matching in 4 steps" },
          { label: "Audio decoder", value: "11.35 M", detail: "12 blocks" },
          { label: "File", value: "27.3 MB", detail: "16-bit weights" },
          { label: "Audio", value: "24 kHz", detail: "mono" },
          { label: "First sound", value: "about 0.5 s", detail: "on Jibo, with short sentences; almost 1 s right after loading" },
          { label: "Speed", value: "0.65 s per second of speech", detail: "on Jibo, with short sentences" },
          { label: "Training", value: "100,000 steps", detail: "8.5 hours of synthetic speech, on a Mac" },
        ],
        choicesHeadline: "What I did to make it fit",
        choices: [
          {
            title: "A single type of block",
            text: "All the heavy work is done by ConvNeXt blocks, so the engine needs only one fast routine. It’s written in C with the Cortex-A15’s NEON instructions and has no dependencies.",
          },
          {
            title: "Audio in pieces",
            text: "The decoder only remembers a few frames, so Jibo starts talking before the whole sentence has been generated.",
          },
          {
            title: "Durations first",
            text: "The model decides how long each phoneme lasts before making any sound. It costs little, and Jibo’s animations need those timings to stay in sync.",
          },
          {
            title: "Harmonics by formula",
            text: "The first version sounded like a bad phone line, because a network this small can’t draw harmonics precisely. Now a formula generates them and the network only shapes the timbre.",
          },
        ],
      },
      how: {
        kicker: "How it works",
        headline: "What happens when you say “Hey Jibo”",
        steps: [
          { title: "It detects its name", text: "The robot does this by itself." },
          {
            title: "The sentence is transcribed",
            text: "The audio goes encrypted to my server, which uses an outside service to transcribe it. A Mac at home running Whisper can do it instead.",
          },
          {
            title: "A language model decides",
            text: "It answers or picks an action, such as dancing, taking a photo or playing the radio. Commands like “stop” skip the model.",
          },
          {
            title: "Jibo answers",
            text: "The voice is generated on the robot sentence by sentence, while the model writes the next one, with the gestures in sync.",
          },
        ],
        mapLabel: "Diagram: the iPhone app talks to Jibo, and Jibo uses my server or a Mac at home, which reach a language model",
        phone: { title: "iPhone", text: "Straight to Jibo at home, through the server from elsewhere" },
        robotLabel: "Jibo",
        robotParts: [
          { title: "jibod", text: "Conversation and tools" },
          { title: "Skills", text: "Clock, radio, camera, games…" },
          { title: "Voice", text: "Generated on the robot" },
          { title: "Original system", text: "Face, motors, camera" },
        ],
        listeners: [
          { title: "My server", text: "Accounts, limits and updates" },
          { title: "A Mac at home", text: "Whisper" },
        ],
        or: "or",
        model: { title: "Language model", text: "Local or in the cloud" },
      },
      partsHeadline: "What I’ve built",
      parts: [
        {
          title: "Robot software",
          tech: "Go",
          text: "A program that runs on Jibo and replaces the servers that closed. It handles the conversation, the tools and the camera, and gives the original system the replies it expects. The factory files are never modified.",
        },
        {
          title: "22 skills rewritten",
          tech: "JavaScript",
          text: "Clock, radio, camera, gallery, greetings, menu and settings, among others. They run on the robot’s own Node 6 and Chromium 53 and use its original animations.",
        },
        { title: "iPhone app", tech: "SwiftUI", text: "For setting Jibo up, talking to it, seeing through its camera and looking at its photos." },
        {
          title: "Server",
          tech: "Go + SQLite",
          text: "Accounts, remote access and a monthly AI spending limit per person, in a single binary on a small ARM machine. It doesn’t store conversations.",
        },
        {
          title: "Updates",
          tech: "Go",
          text: "The robot checks that each version is signed, installs it at night and keeps it on trial. If it can’t run for three minutes without failing, the previous one comes back.",
        },
        {
          title: "Simulators",
          tech: "QEMU, MuJoCo, Web",
          text: "Jibo’s full system running on a Mac, a physical model of its body and a version in the browser. In the physical one I trained a gaze policy that aims with an error of 1.7°, against 3.2° for the classic controller. It hasn’t moved a real robot yet.",
        },
        {
          title: "Plugins",
          tech: "MCP",
          text: "They connect Jibo to other services, such as home automation, without installing anything on the robot.",
        },
        { title: "SDK", tech: "Node.js", text: "For writing new skills and testing them in the simulator." },
      ],
      disclaimer: "An independent personal project. It isn’t for sale and has no connection with the owners of the Jibo brand.",
    },
  },
  es: {
    building: {
      kicker: "En construcción",
      title: "Computer Buddy",
      tagline: "Un agente de IA que usa tu ordenador.",
      body: [
        "Computer Buddy hace tareas en tu ordenador con las mismas aplicaciones, archivos y webs que usas tú. Es el producto en el que trabajo en Nemeda.",
        "Me dedico a cómo el agente maneja el sistema operativo y a la infraestructura donde se ejecuta.",
      ],
      task: "«Pasa esta factura a la hoja de cálculo.»",
      done: "Hecho",
      demoLabel: "Dibujo de un cursor con IA que copia una factura en una hoja de cálculo",
      areas: [
        { title: "Uso del ordenador", text: "El agente trabaja con aplicaciones, archivos y navegadores." },
        { title: "Infraestructura de agentes", text: "Entornos aislados, máquinas virtuales y tareas en la nube." },
        { title: "IA en local", text: "Pruebas con modelos abiertos y optimización de la inferencia." },
        { title: "Multiplataforma", text: "El mismo producto en macOS y en Windows." },
      ],
    },
    now: {
      kicker: "Ahora",
      headline: "En qué trabajo ahora.",
      updated: "Actualizado en diciembre de 2026",
      items: [
        { label: "Construyendo", text: "Computer Buddy, agentes de IA que trabajan con varias aplicaciones y ordenadores." },
        { label: "Experimentando con", text: "Modelos de lenguaje abiertos en NVIDIA Blackwell y Apple Silicon." },
        { label: "Aprendiendo", text: "Fine-tuning de modelos, optimización de inferencia y evaluación de agentes." },
        { label: "En mi tiempo libre", text: "Jibo Harness y domótica." },
      ],
      listeningLabel: "Escuchando",
    },
    beyond: {
      kicker: "Fuera del trabajo",
      headline: "Música, Jibo y mi setup.",
      jibo: {
        title: "Jibo Harness",
        text: "Conocí a Jibo con diez años. Ahora tengo uno y le estoy haciendo el software, la voz, la app y el servidor.",
        cta: "Ver cómo funciona",
      },
      uses: { title: "Mi setup", text: "El hardware y las herramientas que uso.", cta: "Ver la lista" },
    },
    latestRecordLabel: "Último disco",
    uses: {
      kicker: "Lo que uso",
      headline: "Mi setup.",
      body: "El hardware y las herramientas que uso, y para qué.",
      hardwareLabel: "Hardware",
      hardware: [
        { name: "MacBook Pro M6", spec: "32 GB", use: "Desarrollo diario" },
        { name: "iPhone Duo", use: "Probar apps y experiencias" },
        { name: "AirPods Pro 3", use: "Música y reuniones" },
        { name: "Sony WH-1000XM5", use: "Música y reuniones" },
        { name: "Meta Quest 2", use: "Experimentos en VR" },
        { name: "Jibo", use: "Robótica" },
      ],
      toolsLabel: "Herramientas",
      tools: [
        {
          label: "Para programar",
          items: ["Xcode", "Swift", "React", "Python"],
        },
        {
          label: "Para ejecutar modelos",
          items: ["LM Studio", "vLLM", "SGLang"],
        },
        {
          label: "Para desplegar",
          items: ["AWS", "Cloudflare"],
        },
      ],
    },
    jibo: {
      kicker: "Proyecto personal",
      headline: "Jibo Harness",
      lede: "Jibo es un robot social que dejó de hablar cuando cerraron sus servidores. He hecho el software, el modelo de voz, la app para iPhone y el servidor con los que vuelve a funcionar.",
      storyHeadline: "Ocho años después, nos volvemos a ver.",
      thenDate: "12 de junio de 2018",
      thenText: "Tenía diez años. Mi tío consiguió que le prestaran dos robots de la empresa donde trabajaba, Nao y Jibo, para que los conociera.",
      thenCaption: "2018",
      nowDate: "Junio de 2026",
      nowText: [
        "Conseguí un Jibo. La empresa que lo hacía había cerrado y, sin sus servidores, el robot ya no podía conversar.",
        "Empecé Jibo Harness para sustituir con software mío todo lo que faltaba.",
      ],
      nowCaption: "2026",
      voice: {
        kicker: "La voz",
        headline: "Un modelo de voz hecho para el procesador de Jibo",
        body: [
          "Jibo lleva un NVIDIA Tegra K1: cuatro núcleos ARM Cortex-A15 de 32 bits y 2 GB de memoria, que comparte con la cara, los motores y la cámara.",
          "Diseñé y entrené un modelo que cabe ahí y genera la voz en el propio robot, en español y en inglés. Tiene 13,7 millones de parámetros. Qwen3-TTS, el modelo abierto que usé como maestro, tiene unos 600 millones.",
        ],
        specs: [
          { label: "Parámetros", value: "13.658.120" },
          { label: "Codificador de texto", value: "1,37 M", detail: "6 bloques" },
          { label: "Duración, tono e intensidad", value: "0,94 M", detail: "4 bloques, flow matching en 4 pasos" },
          { label: "Decodificador de audio", value: "11,35 M", detail: "12 bloques" },
          { label: "Archivo", value: "27,3 MB", detail: "pesos de 16 bits" },
          { label: "Audio", value: "24 kHz", detail: "mono" },
          { label: "Primer sonido", value: "unos 0,5 s", detail: "en Jibo, con frases cortas; casi 1 s recién cargado" },
          { label: "Velocidad", value: "0,65 s por segundo de voz", detail: "en Jibo, con frases cortas" },
          { label: "Entrenamiento", value: "100.000 pasos", detail: "8,5 horas de voz sintética, en un Mac" },
        ],
        choicesHeadline: "Qué hice para que cupiera",
        choices: [
          {
            title: "Un solo tipo de bloque",
            text: "Todo el cálculo pesado lo hacen bloques ConvNeXt, así que el motor solo necesita una rutina rápida. Está escrito en C con las instrucciones NEON del Cortex-A15 y no tiene dependencias.",
          },
          {
            title: "Audio por trozos",
            text: "El decodificador solo recuerda unos pocos fotogramas, así que Jibo empieza a hablar antes de que esté generada toda la frase.",
          },
          {
            title: "Primero, las duraciones",
            text: "El modelo decide cuánto dura cada fonema antes de crear el sonido. Cuesta poco, y las animaciones de Jibo necesitan esos tiempos para ir sincronizadas.",
          },
          {
            title: "Los armónicos, con una fórmula",
            text: "La primera versión sonaba a teléfono con mala línea, porque una red tan pequeña no dibuja los armónicos con precisión. Ahora los genera una fórmula y la red solo les da el timbre.",
          },
        ],
      },
      how: {
        kicker: "Cómo funciona",
        headline: "Qué pasa cuando dices «Hey Jibo»",
        steps: [
          { title: "Detecta su nombre", text: "Lo hace el propio robot." },
          {
            title: "Se transcribe la frase",
            text: "El audio va cifrado a mi servidor, que usa un servicio externo para transcribirlo. También puede hacerlo un Mac de casa con Whisper.",
          },
          {
            title: "Un modelo de lenguaje decide",
            text: "Contesta o elige una acción, como bailar, hacer una foto o poner la radio. Órdenes como «para» no pasan por el modelo.",
          },
          {
            title: "Jibo responde",
            text: "La voz se genera en el robot frase a frase, mientras el modelo escribe la siguiente, con los gestos sincronizados.",
          },
        ],
        mapLabel: "Esquema: la app del iPhone habla con Jibo, y Jibo usa mi servidor o un Mac de casa, que llegan a un modelo de lenguaje",
        phone: { title: "iPhone", text: "En casa, directo a Jibo; desde fuera, a través del servidor" },
        robotLabel: "Jibo",
        robotParts: [
          { title: "jibod", text: "Conversación y herramientas" },
          { title: "Skills", text: "Reloj, radio, cámara, juegos…" },
          { title: "Voz", text: "Se genera en el robot" },
          { title: "Sistema original", text: "Cara, motores, cámara" },
        ],
        listeners: [
          { title: "Mi servidor", text: "Cuentas, límites y versiones" },
          { title: "Un Mac de casa", text: "Whisper" },
        ],
        or: "o",
        model: { title: "Modelo de lenguaje", text: "En local o en la nube" },
      },
      partsHeadline: "Lo que he construido",
      parts: [
        {
          title: "Software del robot",
          tech: "Go",
          text: "Un programa que corre en Jibo y sustituye a los servidores que cerraron. Lleva la conversación, las herramientas y la cámara, y le da al sistema original las respuestas que espera. No modifica los archivos de fábrica.",
        },
        {
          title: "22 skills reescritas",
          tech: "JavaScript",
          text: "Reloj, radio, cámara, galería, saludos, menú y ajustes, entre otras. Funcionan con el Node 6 y el Chromium 53 que lleva el robot y usan sus animaciones originales.",
        },
        { title: "App para iPhone", tech: "SwiftUI", text: "Para configurar a Jibo, hablar con él, ver por su cámara y mirar sus fotos." },
        {
          title: "Servidor",
          tech: "Go + SQLite",
          text: "Cuentas, acceso desde fuera de casa y un límite mensual de gasto en IA por persona, en un solo binario sobre una máquina ARM pequeña. No guarda las conversaciones.",
        },
        {
          title: "Actualizaciones",
          tech: "Go",
          text: "El robot comprueba que cada versión esté firmada, la instala de noche y la deja a prueba. Si no aguanta tres minutos sin fallar, vuelve la anterior.",
        },
        {
          title: "Simuladores",
          tech: "QEMU, MuJoCo, web",
          text: "El sistema completo de Jibo en un Mac, un modelo físico de su cuerpo y una versión en el navegador. En el físico entrené una política de mirada que apunta con 1,7° de error, frente a los 3,2° del control clásico. Aún no ha movido un robot real.",
        },
        { title: "Plugins", tech: "MCP", text: "Conectan a Jibo con otros servicios, como la domótica, sin instalar nada en el robot." },
        { title: "SDK", tech: "Node.js", text: "Para escribir skills nuevas y probarlas en el simulador." },
      ],
      disclaimer: "Es un proyecto personal e independiente. No está a la venta ni tiene relación con los dueños de la marca Jibo.",
    },
  },
  ca: {
    building: {
      kicker: "En construcció",
      title: "Computer Buddy",
      tagline: "Un agent d’IA que fa servir el teu ordinador.",
      body: [
        "Computer Buddy fa tasques al teu ordinador amb les mateixes aplicacions, fitxers i webs que fas servir tu. És el producte en què treballo a Nemeda.",
        "Em dedico a com l’agent controla el sistema operatiu i a la infraestructura on s’executa.",
      ],
      task: "«Passa aquesta factura al full de càlcul.»",
      done: "Fet",
      demoLabel: "Dibuix d’un cursor amb IA que copia una factura en un full de càlcul",
      areas: [
        { title: "Ús de l’ordinador", text: "L’agent treballa amb aplicacions, fitxers i navegadors." },
        { title: "Infraestructura d’agents", text: "Entorns aïllats, màquines virtuals i tasques al núvol." },
        { title: "IA en local", text: "Proves amb models oberts i optimització de la inferència." },
        { title: "Multiplataforma", text: "El mateix producte a macOS i a Windows." },
      ],
    },
    now: {
      kicker: "Ara",
      headline: "En què treballo ara.",
      updated: "Actualitzat el desembre de 2026",
      items: [
        { label: "Construint", text: "Computer Buddy, agents d’IA que treballen amb diverses aplicacions i ordinadors." },
        { label: "Experimentant amb", text: "Models de llenguatge oberts en NVIDIA Blackwell i Apple Silicon." },
        { label: "Aprenent", text: "Fine-tuning de models, optimització d’inferència i avaluació d’agents." },
        { label: "En el meu temps lliure", text: "Jibo Harness i domòtica." },
      ],
      listeningLabel: "Escoltant",
    },
    beyond: {
      kicker: "Fora de la feina",
      headline: "Música, en Jibo i el meu setup.",
      jibo: {
        title: "Jibo Harness",
        text: "Vaig conèixer en Jibo amb deu anys. Ara en tinc un i li estic fent el programari, la veu, l’app i el servidor.",
        cta: "Veure com funciona",
      },
      uses: { title: "El meu setup", text: "El maquinari i les eines que faig servir.", cta: "Veure la llista" },
    },
    latestRecordLabel: "Últim disc",
    uses: {
      kicker: "Què faig servir",
      headline: "El meu setup.",
      body: "El maquinari i les eines que faig servir, i per a què.",
      hardwareLabel: "Maquinari",
      hardware: [
        { name: "MacBook Pro M6", spec: "32 GB", use: "Desenvolupament diari" },
        { name: "iPhone Duo", use: "Provar apps i experiències" },
        { name: "AirPods Pro 3", use: "Música i reunions" },
        { name: "Sony WH-1000XM5", use: "Música i reunions" },
        { name: "Meta Quest 2", use: "Experiments en VR" },
        { name: "Jibo", use: "Robòtica" },
      ],
      toolsLabel: "Eines",
      tools: [
        {
          label: "Per programar",
          items: ["Xcode", "Swift", "React", "Python"],
        },
        {
          label: "Per executar models",
          items: ["LM Studio", "vLLM", "SGLang"],
        },
        {
          label: "Per desplegar",
          items: ["AWS", "Cloudflare"],
        },
      ],
    },
    jibo: {
      kicker: "Projecte personal",
      headline: "Jibo Harness",
      lede: "En Jibo és un robot social que va deixar de parlar quan van tancar els seus servidors. He fet el programari, el model de veu, l’app per a iPhone i el servidor amb què torna a funcionar.",
      storyHeadline: "Vuit anys després, ens tornem a trobar.",
      thenDate: "12 de juny de 2018",
      thenText: "Tenia deu anys. El meu tiet va aconseguir que li deixessin dos robots de l’empresa on treballava, en Nao i en Jibo, perquè els conegués.",
      thenCaption: "2018",
      nowDate: "Juny de 2026",
      nowText: [
        "Vaig aconseguir un Jibo. L’empresa que el feia havia tancat i, sense els seus servidors, el robot ja no podia conversar.",
        "Vaig començar Jibo Harness per substituir amb programari meu tot el que faltava.",
      ],
      nowCaption: "2026",
      voice: {
        kicker: "La veu",
        headline: "Un model de veu fet per al processador d’en Jibo",
        body: [
          "En Jibo porta un NVIDIA Tegra K1: quatre nuclis ARM Cortex-A15 de 32 bits i 2 GB de memòria, que comparteix amb la cara, els motors i la càmera.",
          "Vaig dissenyar i entrenar un model que hi cap i genera la veu al mateix robot, en castellà i en anglès. Té 13,7 milions de paràmetres. Qwen3-TTS, el model obert que vaig fer servir com a mestre, en té uns 600 milions.",
        ],
        specs: [
          { label: "Paràmetres", value: "13.658.120" },
          { label: "Codificador de text", value: "1,37 M", detail: "6 blocs" },
          { label: "Durada, to i intensitat", value: "0,94 M", detail: "4 blocs, flow matching en 4 passos" },
          { label: "Descodificador d’àudio", value: "11,35 M", detail: "12 blocs" },
          { label: "Fitxer", value: "27,3 MB", detail: "pesos de 16 bits" },
          { label: "Àudio", value: "24 kHz", detail: "mono" },
          { label: "Primer so", value: "uns 0,5 s", detail: "en un Jibo, amb frases curtes; gairebé 1 s acabat de carregar" },
          { label: "Velocitat", value: "0,65 s per segon de veu", detail: "en un Jibo, amb frases curtes" },
          { label: "Entrenament", value: "100.000 passos", detail: "8,5 hores de veu sintètica, en un Mac" },
        ],
        choicesHeadline: "Què vaig fer perquè hi cabés",
        choices: [
          {
            title: "Un sol tipus de bloc",
            text: "Tot el càlcul pesat el fan blocs ConvNeXt, així que el motor només necessita una rutina ràpida. Està escrit en C amb les instruccions NEON del Cortex-A15 i no té dependències.",
          },
          {
            title: "Àudio a trossos",
            text: "El descodificador només recorda uns quants fotogrames, així que en Jibo comença a parlar abans que estigui generada tota la frase.",
          },
          {
            title: "Primer, les durades",
            text: "El model decideix quant dura cada fonema abans de crear el so. Costa poc, i les animacions d’en Jibo necessiten aquests temps per anar sincronitzades.",
          },
          {
            title: "Els harmònics, amb una fórmula",
            text: "La primera versió sonava a telèfon amb mala línia, perquè una xarxa tan petita no dibuixa els harmònics amb precisió. Ara els genera una fórmula i la xarxa només els dona el timbre.",
          },
        ],
      },
      how: {
        kicker: "Com funciona",
        headline: "Què passa quan dius «Hey Jibo»",
        steps: [
          { title: "Detecta el seu nom", text: "Ho fa el mateix robot." },
          {
            title: "Es transcriu la frase",
            text: "L’àudio va xifrat al meu servidor, que fa servir un servei extern per transcriure’l. També ho pot fer un Mac de casa amb Whisper.",
          },
          {
            title: "Un model de llenguatge decideix",
            text: "Contesta o tria una acció, com ballar, fer una foto o posar la ràdio. Ordres com «para» no passen pel model.",
          },
          {
            title: "En Jibo respon",
            text: "La veu es genera al robot frase a frase, mentre el model escriu la següent, amb els gestos sincronitzats.",
          },
        ],
        mapLabel: "Esquema: l’app de l’iPhone parla amb en Jibo, i en Jibo fa servir el meu servidor o un Mac de casa, que arriben a un model de llenguatge",
        phone: { title: "iPhone", text: "A casa, directe a en Jibo; des de fora, a través del servidor" },
        robotLabel: "Jibo",
        robotParts: [
          { title: "jibod", text: "Conversa i eines" },
          { title: "Skills", text: "Rellotge, ràdio, càmera, jocs…" },
          { title: "Veu", text: "Es genera al robot" },
          { title: "Sistema original", text: "Cara, motors, càmera" },
        ],
        listeners: [
          { title: "El meu servidor", text: "Comptes, límits i versions" },
          { title: "Un Mac de casa", text: "Whisper" },
        ],
        or: "o",
        model: { title: "Model de llenguatge", text: "En local o al núvol" },
      },
      partsHeadline: "Què he construït",
      parts: [
        {
          title: "Programari del robot",
          tech: "Go",
          text: "Un programa que corre a en Jibo i substitueix els servidors que van tancar. Porta la conversa, les eines i la càmera, i dona al sistema original les respostes que espera. No modifica els fitxers de fàbrica.",
        },
        {
          title: "22 skills reescrites",
          tech: "JavaScript",
          text: "Rellotge, ràdio, càmera, galeria, salutacions, menú i ajustos, entre d’altres. Funcionen amb el Node 6 i el Chromium 53 que porta el robot i fan servir les seves animacions originals.",
        },
        {
          title: "App per a iPhone",
          tech: "SwiftUI",
          text: "Per configurar en Jibo, parlar-hi, veure-hi per la seva càmera i mirar les seves fotos.",
        },
        {
          title: "Servidor",
          tech: "Go + SQLite",
          text: "Comptes, accés des de fora de casa i un límit mensual de despesa en IA per persona, en un sol binari sobre una màquina ARM petita. No guarda les converses.",
        },
        {
          title: "Actualitzacions",
          tech: "Go",
          text: "El robot comprova que cada versió estigui signada, la instal·la de nit i la deixa a prova. Si no aguanta tres minuts sense fallar, torna l’anterior.",
        },
        {
          title: "Simuladors",
          tech: "QEMU, MuJoCo, web",
          text: "El sistema complet d’en Jibo en un Mac, un model físic del seu cos i una versió al navegador. Al físic hi vaig entrenar una política de mirada que apunta amb 1,7° d’error, davant dels 3,2° del control clàssic. Encara no ha mogut un robot real.",
        },
        { title: "Plugins", tech: "MCP", text: "Connecten en Jibo amb altres serveis, com la domòtica, sense instal·lar res al robot." },
        { title: "SDK", tech: "Node.js", text: "Per escriure skills noves i provar-les al simulador." },
      ],
      disclaimer: "És un projecte personal i independent. No està a la venda ni té relació amb els propietaris de la marca Jibo.",
    },
  },
};
