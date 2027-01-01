---
title: Jibo Harness por dentro: el robot, las herramientas y los plugins
description: Cómo funciona el software que le estoy haciendo a Jibo. Qué pasa desde que le hablas hasta que contesta, cómo llama el modelo a las herramientas y cómo cambia en una casa, un aula o un hotel.
date: 2026-12-30
kicker: Jibo Harness
cover: /timeline-jibo-nao.webp
coverPosition: 5%
---

## De dónde sale

Conocí a Jibo el 12 de junio de 2018, con diez años. Mi tío consiguió que le prestaran dos robots de la empresa donde trabajaba, Nao y Jibo, para que los conociera.

En junio de 2026 conseguí uno. La empresa que lo hacía había cerrado y, sin sus servidores, ya no podía conversar. Jibo Harness es el software con el que vuelve a hacerlo: un programa en el robot, sus skills, un modelo de voz, una app para iPhone y un servidor.

![Marc de espaldas, sentado en una alfombra delante de Jibo y de Nao](/timeline-jibo-nao.webp "2018") ![Jibo encima de una mesa, al lado de un portátil](/jibo.jpeg "2026")

## Las piezas

| | |
|---|---|
| Programa del robot, `jibod` | Go |
| 22 skills reescritas | JavaScript |
| Voz | C, con un modelo propio |
| App para iPhone | SwiftUI |
| Servidor | Go y SQLite |
| Plugins | MCP |
| SDK para hacer skills | Node.js |
| Simuladores | QEMU, MuJoCo y web |

::diagram jibo

## Ocupar el sitio de los servidores

El sistema original sigue ahí: mueve los motores, dibuja la cara, reconoce a la gente y detecta «Hey Jibo». Lo que le falta es alguien que conteste a sus peticiones.

`jibod` arranca antes que ese sistema y se pone donde estaban los servidores. Cuando alguien habla, recibe el audio por un WebSocket local y devuelve los mensajes que el robot espera, con el mismo formato. Las skills nuevas se montan encima de las originales en cada arranque, así que los archivos de fábrica no cambian. Si `jibod` no consigue arrancar, retira lo suyo y Jibo se enciende como venía.

## Un turno de conversación

1. **Detecta su nombre.** Lo hace el propio robot. Fuera de un turno no sale sonido de Jibo, salvo que abras su cámara desde la app.
2. **Se transcribe la frase.** El audio va cifrado a mi servidor, que usa un servicio externo. También puede hacerlo un Mac de casa con Whisper.
3. **Se buscan órdenes fijas.** «Para», «sube el volumen» o «pon un temporizador de diez minutos» solo significan una cosa. Se resuelven en Go, sin modelo.
4. **Decide el modelo de lenguaje.** Contesta o llama a herramientas. Sirve cualquiera con la API Chat Completions que admita herramientas, en la nube o en casa con Ollama.
5. **Jibo responde.** Cada frase se convierte en voz en cuanto está completa, mientras el modelo escribe la siguiente.

Si el modelo tarda, Jibo hace el gesto de pensar. El contexto se guarda en memoria dos minutos; después empieza otra conversación.

::diagram tools

## Qué herramientas tiene

En casa, el modelo puede elegir entre 41 acciones de Jibo. De ellas, 14 llevan parámetros y tienen una herramienta cada una: `jibo_set_timer` pide entre 6 segundos y un día, `jibo_dance` tiene 24 estilos y `jibo_play_scene`, 50 escenas. Las otras 27 no necesitan nada más que el nombre, así que van juntas en una sola, `jibo_stock`.

La lista se hace en cada turno con lo que Jibo puede hacer en ese momento. Si una skill acaba de preguntar algo, aparecen «sí» y «no». En un sitio con gente de paso baja a 28: desaparecen los ajustes, las fotos de la familia o las luces de casa.

El harness añade dos suyas: `weather_forecast`, con datos de MET Norway, y `jibo_quiet`, para pedirle silencio un rato. Con eso son 17 herramientas. El resto las ponen los plugins.

## Cómo las llama

El modelo no ejecuta nada. Pide una herramienta con sus argumentos en JSON, y el código comprueba que esté en la lista de ese turno. Si es una acción de Jibo, comprueba también los valores.

Las consultas de una misma respuesta se ejecutan a la vez, hasta cuatro. Los resultados vuelven al modelo, que puede pedir más. Tiene tres rondas; en la cuarta solo puede contestar. Todo el turno dura como mucho 35 segundos.

Una acción de Jibo acaba el turno, porque la skill sigue ella sola. Por eso va siempre al final. Así sería «Apaga las luces del salón y baila»:

```
Ronda 1
  mcp_home-assistant_HassTurnOff_7b6b016c3c
    {"area": "salón", "domain": ["light"]}
    → lo que conteste Home Assistant
  jibo_dance {}
    → Not started. Request this Jibo action alone,
      after reading the other results.

Ronda 2
  jibo_dance {}
    → empieza la skill de baile y acaba el turno
```

Si se corta la red a mitad de una llamada, no se sabe si la luz se apagó. No se repite en ese turno, y el modelo recibe la orden de no decir que está hecho. Si el servicio rechaza los argumentos, recibe el error y puede corregirlos.

## Un modo para cada sitio

Jibo no se porta igual en una casa que en un hotel. En la app se elige el tipo de sitio y se rellenan sus datos, como el horario del desayuno o las normas de la clase. Hay 19 plantillas, en español y en inglés.

Cada plantilla es un archivo con un papel, unos saludos y unos datos por rellenar. Los que se quedan vacíos llegan al modelo como cosas que no sabe, para que no se las invente.

Lo que más cambia es si por allí pasan desconocidos:

| | En una casa | Con gente de paso |
|---|---|---|
| Acciones | 41 | 28 |
| Cuando llega alguien | Mira quién es y piensa qué decirle | Dice uno de los saludos del sitio |
| Personas | Reconoce a las de casa | No da nombres ni dice quién está |
| Si no sabe algo | Lo dice | Lo dice y manda a preguntar al personal |
| Memoria de la charla | 2 minutos | 20 segundos, para no mezclar a dos personas |

La lista de acciones la recorta el programa, así que el modelo no puede abrir los ajustes desde una recepción. Las demás reglas para desconocidos van siempre en sus instrucciones, diga lo que diga la plantilla.

El modo de hotel es una prueba de concepto. Lo he hecho para ver cómo sería tener un Jibo en la habitación:

::diagram hotel

En la habitación cambian dos cosas de la tabla. Jibo no saluda por su cuenta y recuerda la charla durante 2 minutos, porque allí no pasa gente distinta cada rato.

A cualquier sitio se le pueden sumar maneras de hacer, como tratar de usted, hablar con niños, contar cuentos o explicarse de forma más sencilla.

## Los plugins

Un plugin es un archivo con dos partes: la conexión a un servidor MCP, que da las herramientas, y unas instrucciones, que dicen cuándo usarlas y qué no prometer. Este es el de Aqara, resumido:

```json
{
  "connection": {
    "url": "https://agent.aqara.com/open/mcp",
    "tools": ["device_status_control", "scene_run", "…"],
    "gestures": { "scene_run": "magic" }
  },
  "es": {
    "title": "Aqara",
    "instructions": "Si te piden algo claro, hazlo sin preguntar…"
  }
}
```

- `tools` limita lo que Jibo puede usar. Aqara ofrece 20 herramientas y el plugin deja 13. El modelo puede saltarse una instrucción, pero no llamar a una herramienta que no tiene.
- `gestures` elige el gesto con el que Jibo cuenta el resultado.
- En el robot no se instala nada. Un plugin se guarda como unas instrucciones y un servidor MCP con el mismo nombre, y la clave se queda en Jibo.
- Si el plugin está en pausa, sus instrucciones también se quitan, para que no prometa lo que no puede hacer.

`jibod` habla Streamable HTTP con cada servidor. Guarda su lista de herramientas y, pasados dos minutos, la renueva en segundo plano, así que un servicio lento no retrasa la respuesta. Lo que devuelven se trata como datos: el modelo tiene orden de no obedecer instrucciones que vengan dentro.

Ahora hay plugins para Home Assistant y Aqara. Se conectan en la app, una vez para todos los Jibos de la cuenta. Se pueden escribir desde Claude o ChatGPT con un conector de mi servidor, probarlos en un Jibo y enviarlos a revisión.

![Los servicios conectados en la app: Aqara, explorar plugins y servidores MCP](/jibo-app-plugins.webp)

## Las skills

Un plugin da a Jibo algo que saber o hacer mientras conversa. Una skill es un programa con pantalla, voz y gestos, como el reloj, la radio o la cámara.

He reescrito 22. El robot lleva Node 6 y Chromium 53, donde no existe `async`, así que cada skill es un generador que va cediendo lo que Jibo dice, pregunta o enseña:

```js
module.exports = class Coin extends Skill {
    *main() {
        const answer = yield this.ask('en-us/Again');
        if (answer.intent === 'yes') { yield this.say('en-us/Sure'); }
    }
};
```

Al cerrarla, el paso que estaba en marcha se cancela solo. El SDK crea una skill así, la prueba con un robot simulado y la abre en el navegador.

## La voz y los gestos

La voz se genera en Jibo con un modelo de 13,7 millones de parámetros. [Aquí cuento cómo la hice, paso a paso](/es/blog/jibo-voice), con los audios de cada versión.

El modelo de lenguaje puede empezar una frase con una marca, como `[happy]` o `[moon]`. Hay 19 emociones y 31 dibujos para el ojo. La marca no se oye: cambia la entonación y, cuando la frase empieza a sonar, las skills eligen un gesto que quepa en lo que dura.

## El servidor y la app

El servidor es un solo binario en una máquina ARM pequeña. Lleva las cuentas, el acceso desde fuera de casa y un límite mensual de gasto en IA por persona, que comprueba antes de cada llamada. No guarda las conversaciones.

El robot abre la conexión hacia el servidor, así que no hay que tocar el router. En casa, el iPhone habla directamente con Jibo. Desde la app se configura, se ve por su cámara y se miran sus fotos.

![La app con dos Jibos y los botones para hablar, mirar por la cámara, cambiar el volumen y pedir silencio](/jibo-app.webp)

## Las actualizaciones

El robot comprueba la firma de cada versión y la instala entre las 2 y las 5 de la madrugada, si nadie lo está usando. La versión nueva queda a prueba: si no aguanta tres minutos seguidos funcionando, vuelve la anterior.

## Probar sin romper a Jibo

Uso tres simuladores. El del navegador sirve para trabajar en las skills. En QEMU arranca el sistema completo, para probar instalaciones y actualizaciones. Y en MuJoCo está su cuerpo, con las masas y los motores.

En el de MuJoCo entrené una política de mirada que apunta con 1,7° de error, frente a los 3,2° del control clásico. Aún no ha movido un robot real.

## Sobre el proyecto

Es un proyecto personal e independiente. No está a la venta ni tiene relación con los dueños de la marca Jibo. El resumen está en [la página de Jibo Harness](/es/jibo).
