---
title: Com vaig fer la veu d’en Jibo, pas a pas
description: Un TTS de 27 MB que parla castellà i anglès dins del robot, en un xip del 2014. Què vaig canviar a cada versió i com sonava, amb els àudios.
date: 2027-01-01
kicker: Jibo Harness
cover: /jibo.jpeg
---

## El que buscava

En Jibo és un robot social que va deixar de conversar quan van tancar els seus servidors. En vaig aconseguir un el juny del 2026 i li estic fent [el programari que li falta](/ca/jibo).

Volia una veu que parlés castellà i anglès i que es generés al mateix robot. El processador és un NVIDIA Tegra K1, amb quatre nuclis ARM de 32 bits, i els 2 GB de memòria els comparteix amb la cara, els motors i la càmera.

![En Jibo damunt d’una taula, al costat d’un portàtil](/jibo.jpeg "2026")

## 1. Descriure la veu

Vaig començar per un text: un noi jove, amb veu de tenor lleugera, càlida, curiosa i amb un somriure que se sent. Qwen3-TTS, un model de veu obert, va inventar una veu a partir d’aquesta descripció. No vaig fer servir gravacions de cap persona ni d’en Jibo original.

## 2. Pujar-la tres semitons

Sonava com una persona adulta, i en Jibo és petit. La vaig pujar tres semitons, movent alhora el to i el timbre. És la mateixa gravació, abans i després.

::clip /voice/steps/pitch-before.m4a | Abans | La veu tal com va sortir de la descripció
::clip /voice/steps/pitch-after.m4a | Després | Tres semitons més amunt

## 3. Ensenyar-la a un model petit

Qwen3-TTS ocupa uns 4 GB al meu Mac, així que en Jibo no hi cap. El vaig fer servir de mestre: va llegir milers de frases amb aquesta veu, 8,5 hores d’àudio, i amb elles vaig entrenar un model meu de 13,7 milions de paràmetres. El mestre en té uns 600 milions.

## 4. La primera versió sonava a mala línia

Amb 16 minuts d’entrenament ja se l’entenia, però semblava que truqués per telèfon amb mala cobertura. En mesurar-ho, entre 1 i 4 kHz hi havia més soroll i menys harmònics que a la veu del mestre. Una xarxa tan petita no els dibuixa amb precisió.

## 5. Els harmònics, amb una fórmula

Vaig canviar la manera de crear el so. Una fórmula genera un tren de polsos amb tots els harmònics del to, i a banda hi ha soroll per a la respiració i les consonants. La xarxa només els dona el timbre a tots dos. El soroll de mala línia va desaparèixer.

## 6. La versió millorada

La veu ja funcionava, però fallava en coses concretes. Llegia malament «I’m» i «don’t», i també noms amb accent, telèfons i paraules angleses dins d’una frase en castellà. Ho vaig corregir i la vaig entrenar 10.000 passos més amb frases que no havia practicat, com ara respostes d’una o dues paraules.

Després va llegir 600 vegades un grup de frases de prova, i un reconeixedor de veu les va transcriure. Aquestes són les lletres que va entendre malament:

| | |
|---|---|
| Castellà, abans | 5,3 % |
| Castellà, ara | 2,9 % |
| Anglès, abans | 7,0 % |
| Anglès, ara | 3,8 % |

Els números no diuen si una veu sona bé. Per decidir-ho vaig escoltar tres versions sense saber quina era quina, i vaig triar aquesta.

::dark

## La mateixa frase a cada versió

En castellà: «¿Sabías que los pulpos tienen tres corazones? A mí me parece increíble».

::clip /voice/steps/es-teacher.m4a | El mestre | Qwen3-TTS, al Mac
::clip /voice/steps/es-first.m4a | La primera | 16 minuts d’entrenament
::clip /voice/steps/es-fixed.m4a | La de la fórmula | Sense el soroll de mala línia
::clip /voice/steps/es-current.m4a | La millorada | La que faig servir ara

## Com sona ara

El mateix model parla els dos idiomes.

::voice es

::voice en

## Els números

| | |
|---|---|
| Paràmetres | 13.658.120 |
| Fitxer | 27,3 MB, amb pesos de 16 bits |
| Àudio | 24 kHz, mono |
| Primer so al robot | uns 0,5 s, amb frases curtes |
| Velocitat al robot | 0,65 s per segon de veu |
| Entrenament | 100.000 passos, en un Mac |

El motor està escrit en C amb les instruccions NEON del processador i no té dependències. A [la pàgina de Jibo Harness](/ca/jibo) hi ha la resta: el programari del robot, l’app i el servidor.
