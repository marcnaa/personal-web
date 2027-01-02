---
title: Cómo hice la voz de Jibo, paso a paso
description: Un TTS de 27 MB que habla español e inglés dentro del robot, en un chip de 2014. Qué cambié en cada versión y cómo sonaba, con los audios.
date: 2027-01-01
kicker: Jibo Harness
cover: /jibo.jpeg
---

## Lo que buscaba

Jibo es un robot social que dejó de conversar cuando cerraron sus servidores. Conseguí uno en junio de 2026 y le estoy haciendo [el software que le falta](/es/jibo).

Quería una voz que hablara español e inglés y que se generase en el propio robot. Su procesador es un NVIDIA Tegra K1, con cuatro núcleos ARM de 32 bits, y los 2 GB de memoria los comparte con la cara, los motores y la cámara.

![Jibo encima de una mesa, al lado de un portátil](/jibo.jpeg "2026")

## 1. Describir la voz

Empecé por un texto: un chico joven, con voz de tenor ligera, cálida, curiosa y con una sonrisa que se oye. Qwen3-TTS, un modelo de voz abierto, inventó una voz a partir de esa descripción. No usé grabaciones de ninguna persona ni del Jibo original.

## 2. Subirla tres semitonos

Sonaba a una persona adulta, y Jibo es pequeño. La subí tres semitonos, moviendo a la vez el tono y el timbre. Es la misma grabación, antes y después.

::clip /voice/steps/pitch-before.m4a | Antes | La voz tal como salió de la descripción
::clip /voice/steps/pitch-after.m4a | Después | Tres semitonos más arriba

## 3. Enseñársela a un modelo pequeño

Qwen3-TTS ocupa unos 4 GB en mi Mac, así que en Jibo no cabe. Lo usé como maestro: leyó miles de frases con esa voz, 8,5 horas de audio, y con ellas entrené un modelo mío de 13,7 millones de parámetros. El maestro tiene unos 600 millones.

## 4. La primera versión sonaba a mala línea

Con 16 minutos de entrenamiento ya se le entendía, pero parecía que llamaba por teléfono con mala cobertura. Al medirlo, entre 1 y 4 kHz había más ruido y menos armónicos que en la voz del maestro. Una red tan pequeña no los dibuja con precisión.

## 5. Los armónicos, con una fórmula

Cambié la forma de crear el sonido. Una fórmula genera un tren de pulsos con todos los armónicos del tono, y aparte hay ruido para la respiración y las consonantes. La red solo les da el timbre a los dos. El ruido de mala línea desapareció.

## 6. La versión mejorada

La voz ya funcionaba, pero fallaba en cosas concretas. Leía mal «I’m» y «don’t», y también nombres con acento, teléfonos y palabras inglesas dentro de una frase en español. Lo corregí y la entrené 10.000 pasos más con frases que no había practicado, como respuestas de una o dos palabras.

Después leyó 600 veces un grupo de frases de prueba, y un reconocedor de voz las transcribió. Estas son las letras que entendió mal:

| | |
|---|---|
| Español, antes | 5,3 % |
| Español, ahora | 2,9 % |
| Inglés, antes | 7,0 % |
| Inglés, ahora | 3,8 % |

Los números no dicen si una voz suena bien. Para decidirlo escuché tres versiones sin saber cuál era cuál, y elegí esta.

::dark

## La misma frase en cada versión

«¿Sabías que los pulpos tienen tres corazones? A mí me parece increíble».

::clip /voice/steps/es-teacher.m4a | El maestro | Qwen3-TTS, en el Mac
::clip /voice/steps/es-first.m4a | La primera | 16 minutos de entrenamiento
::clip /voice/steps/es-fixed.m4a | La de la fórmula | Sin el ruido de mala línea
::clip /voice/steps/es-current.m4a | La mejorada | La que uso ahora

## Cómo suena ahora

El mismo modelo habla los dos idiomas.

::voice es

::voice en

## Los números

| | |
|---|---|
| Parámetros | 13.658.120 |
| Archivo | 27,3 MB, con pesos de 16 bits |
| Audio | 24 kHz, mono |
| Primer sonido en Jibo | unos 0,5 s, con frases cortas |
| Velocidad en Jibo | 0,65 s por segundo de voz |
| Entrenamiento | 100.000 pasos, en un Mac |

El motor está escrito en C con las instrucciones NEON del procesador y no tiene dependencias. En [la página de Jibo Harness](/es/jibo) está el resto: el software del robot, la app y el servidor.
