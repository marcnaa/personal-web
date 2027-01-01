---
title: Jibo Harness per dins: el robot, les eines i els plugins
description: Com funciona el programari que li estic fent a en Jibo. Què passa des que li parles fins que contesta, com crida el model les eines i com canvia en una casa, una aula o un hotel.
date: 2026-12-30
kicker: Jibo Harness
cover: /timeline-jibo-nao.webp
coverPosition: 5%
---

## D’on surt

Vaig conèixer en Jibo el 12 de juny del 2018, amb deu anys. El meu tiet va aconseguir que li deixessin dos robots de l’empresa on treballava, en Nao i en Jibo, perquè els conegués.

El juny del 2026 en vaig aconseguir un. L’empresa que el feia havia tancat i, sense els seus servidors, ja no podia conversar. Jibo Harness és el programari amb què ho torna a fer: un programa al robot, les seves skills, un model de veu, una app per a iPhone i un servidor.

![En Marc d’esquena, assegut en una catifa davant d’en Jibo i d’en Nao](/timeline-jibo-nao.webp "2018") ![En Jibo sobre una taula, al costat d’un portàtil](/jibo.jpeg "2026")

## Les peces

| | |
|---|---|
| Programa del robot, `jibod` | Go |
| 22 skills reescrites | JavaScript |
| Veu | C, amb un model propi |
| App per a iPhone | SwiftUI |
| Servidor | Go i SQLite |
| Plugins | MCP |
| SDK per fer skills | Node.js |
| Simuladors | QEMU, MuJoCo i web |

::diagram jibo

## Ocupar el lloc dels servidors

El sistema original continua allà: mou els motors, dibuixa la cara, reconeix la gent i detecta «Hey Jibo». El que li falta és algú que contesti les seves peticions.

`jibod` arrenca abans que aquest sistema i es posa on hi havia els servidors. Quan algú parla, rep l’àudio per un WebSocket local i torna els missatges que el robot espera, amb el mateix format. Les skills noves es munten sobre les originals a cada arrencada, de manera que els fitxers de fàbrica no canvien. Si `jibod` no aconsegueix arrencar, retira el que és seu i en Jibo s’encén com venia.

## Un torn de conversa

1. **Detecta el seu nom.** Ho fa el mateix robot. Fora d’un torn no surt so d’en Jibo, tret que n’obris la càmera des de l’app.
2. **Es transcriu la frase.** L’àudio va xifrat al meu servidor, que fa servir un servei extern. També ho pot fer un Mac de casa amb Whisper.
3. **Es busquen ordres fixes.** «Para», «sube el volumen» o «pon un temporizador de diez minutos» només volen dir una cosa. Es resolen en Go, sense model.
4. **Decideix el model de llenguatge.** Contesta o crida eines. Serveix qualsevol amb l’API Chat Completions que admeti eines, al núvol o a casa amb Ollama.
5. **En Jibo respon.** Cada frase es converteix en veu quan està completa, mentre el model escriu la següent.

Si el model triga, en Jibo fa el gest de pensar. El context es guarda en memòria dos minuts; després comença una altra conversa. En Jibo parla castellà i anglès, per això les ordres són en castellà.

::diagram tools

## Quines eines té

A casa, el model pot triar entre 41 accions d’en Jibo. D’aquestes, 14 porten paràmetres i tenen una eina cadascuna: `jibo_set_timer` demana entre 6 segons i un dia, `jibo_dance` té 24 estils i `jibo_play_scene`, 50 escenes. Les altres 27 no necessiten res més que el nom, així que van juntes en una de sola, `jibo_stock`.

La llista es fa a cada torn amb el que en Jibo pot fer en aquell moment. Si una skill acaba de preguntar alguna cosa, hi apareixen «sí» i «no». En un lloc amb gent de pas baixa a 28: desapareixen els ajustos, les fotos de la família o els llums de casa.

El harness n’hi afegeix dues: `weather_forecast`, amb dades de MET Norway, i `jibo_quiet`, per demanar-li silenci una estona. Amb això són 17 eines. La resta les posen els plugins.

## Com les crida

El model no executa res. Demana una eina amb els arguments en JSON, i el codi comprova que sigui a la llista d’aquell torn. Si és una acció d’en Jibo, comprova també els valors.

Les consultes d’una mateixa resposta s’executen alhora, fins a quatre. Els resultats tornen al model, que en pot demanar més. Té tres rondes; a la quarta només pot contestar. Tot el torn dura com a màxim 35 segons.

Una acció d’en Jibo acaba el torn, perquè la skill continua sola. Per això va sempre al final. Així aniria «Apaga las luces del salón y baila»:

```
Ronda 1
  mcp_home-assistant_HassTurnOff_7b6b016c3c
    {"area": "salón", "domain": ["light"]}
    → el que contesti Home Assistant
  jibo_dance {}
    → Not started. Request this Jibo action alone,
      after reading the other results.

Ronda 2
  jibo_dance {}
    → comença la skill de ball i s’acaba el torn
```

Si es talla la xarxa a mitja crida, no se sap si el llum s’ha apagat. No es repeteix en aquell torn, i el model rep l’ordre de no dir que està fet. Si el servei rebutja els arguments, el model rep l’error i els pot corregir.

## Un mode per a cada lloc

En Jibo no es comporta igual en una casa que en un hotel. A l’app es tria el tipus de lloc i s’omplen les seves dades, com l’horari de l’esmorzar o les normes de la classe. Hi ha 19 plantilles, en castellà i en anglès.

Cada plantilla és un fitxer amb un paper, unes salutacions i unes dades per omplir. Les que es queden buides arriben al model com a coses que no sap, perquè no se les inventi.

El que més canvia és si per allà hi passen desconeguts:

| | En una casa | Amb gent de pas |
|---|---|---|
| Accions | 41 | 28 |
| Quan arriba algú | Mira qui és i pensa què dir-li | Diu una de les salutacions del lloc |
| Persones | Reconeix les de casa | No dona noms ni diu qui hi ha |
| Si no sap una cosa | Ho diu | Ho diu i envia a preguntar al personal |
| Memòria de la conversa | 2 minuts | 20 segons, per no barrejar dues persones |

La llista d’accions la retalla el programa, així que el model no pot obrir els ajustos des d’una recepció. Les altres regles per a desconeguts van sempre a les seves instruccions, digui el que digui la plantilla.

El mode d’hotel és una prova de concepte. L’he fet per veure com seria tenir un Jibo a l’habitació:

::diagram hotel

A l’habitació canvien dues coses de la taula. En Jibo no saluda pel seu compte i recorda la conversa durant 2 minuts, perquè allà no hi passa gent diferent cada estona.

A qualsevol lloc s’hi poden sumar maneres de fer, com tractar de vostè, parlar amb nens, explicar contes o expressar-se de manera més senzilla.

## Els plugins

Un plugin és un fitxer amb dues parts: la connexió a un servidor MCP, que dona les eines, i unes instruccions, que diuen quan fer-les servir i què no prometre. Aquest és el d’Aqara, resumit:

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

- `tools` limita el que en Jibo pot fer servir. Aqara ofereix 20 eines i el plugin en deixa 13. El model es pot saltar una instrucció, però no cridar una eina que no té.
- `gestures` tria el gest amb què en Jibo explica el resultat.
- Al robot no s’hi instal·la res. Un plugin es guarda com unes instruccions i un servidor MCP amb el mateix nom, i la clau es queda a en Jibo.
- Si el plugin està en pausa, les seves instruccions també es treuen, perquè no prometi el que no pot fer.

`jibod` parla Streamable HTTP amb cada servidor. En guarda la llista d’eines i, passats dos minuts, la renova en segon pla, així que un servei lent no endarrereix la resposta. El que tornen es tracta com a dades: el model té l’ordre de no obeir instruccions que vinguin a dins.

Ara hi ha plugins per a Home Assistant i Aqara. Es connecten a l’app, un cop per a tots els Jibos del compte. Es poden escriure des de Claude o ChatGPT amb un connector del meu servidor, provar-los en un Jibo i enviar-los a revisió.

![Els serveis connectats a l’app: Aqara, explorar plugins i servidors MCP](/jibo-app-plugins.webp)

## Les skills

Un plugin dona a en Jibo alguna cosa per saber o per fer mentre conversa. Una skill és un programa amb pantalla, veu i gestos, com el rellotge, la ràdio o la càmera.

N’he reescrit 22. El robot porta Node 6 i Chromium 53, on no existeix `async`, així que cada skill és un generador que va cedint el que en Jibo diu, pregunta o ensenya:

```js
module.exports = class Coin extends Skill {
    *main() {
        const answer = yield this.ask('en-us/Again');
        if (answer.intent === 'yes') { yield this.say('en-us/Sure'); }
    }
};
```

Quan es tanca, el pas que estava en marxa es cancel·la sol. L’SDK crea una skill així, la prova amb un robot simulat i l’obre al navegador.

## La veu i els gestos

La veu es genera a en Jibo amb un model de 13,7 milions de paràmetres. [Aquí explico com la vaig fer, pas a pas](/ca/blog/jibo-voice), amb els àudios de cada versió.

El model de llenguatge pot començar una frase amb una marca, com `[happy]` o `[moon]`. Hi ha 19 emocions i 31 dibuixos per a l’ull. La marca no se sent: canvia l’entonació i, quan la frase comença a sonar, les skills trien un gest que càpiga en el que dura.

## El servidor i l’app

El servidor és un sol binari en una màquina ARM petita. Porta els comptes, l’accés des de fora de casa i un límit mensual de despesa en IA per persona, que comprova abans de cada crida. No guarda les converses.

El robot obre la connexió cap al servidor, així que no cal tocar l’encaminador. A casa, l’iPhone parla directament amb en Jibo. Des de l’app es configura, s’hi veu per la seva càmera i es miren les seves fotos.

![L’app amb dos Jibos i els botons per parlar, mirar per la càmera, canviar el volum i demanar silenci](/jibo-app.webp)

## Les actualitzacions

El robot comprova la signatura de cada versió i la instal·la entre les 2 i les 5 de la matinada, si ningú l’està fent servir. La versió nova queda a prova: si no aguanta tres minuts seguits funcionant, torna l’anterior.

## Provar sense trencar en Jibo

Faig servir tres simuladors. El del navegador és per treballar en les skills. A QEMU hi arrenca el sistema complet, per provar instal·lacions i actualitzacions. I a MuJoCo hi ha el seu cos, amb les masses i els motors.

Al de MuJoCo hi vaig entrenar una política de mirada que apunta amb 1,7° d’error, davant dels 3,2° del control clàssic. Encara no ha mogut un robot real.

## Sobre el projecte

És un projecte personal i independent. No està a la venda ni té relació amb els propietaris de la marca Jibo. El resum és a [la pàgina de Jibo Harness](/ca/jibo).
