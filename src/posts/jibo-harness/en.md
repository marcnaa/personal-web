---
title: Inside Jibo Harness: the robot, the tools and the plugins
description: How the software I’m making for Jibo works. What happens between talking to it and hearing the answer, how the model calls the tools and how it changes in a home, a classroom or a hotel.
date: 2026-12-30
kicker: Jibo Harness
cover: /timeline-jibo-nao.webp
coverPosition: 5%
---

## Where it comes from

I met Jibo on 12 June 2018, when I was ten. My uncle arranged to borrow two robots from the company he worked for, Nao and Jibo, so that I could meet them.

In June 2026 I got one. The company that made it had closed and, without its servers, it could no longer hold a conversation. Jibo Harness is the software that lets it talk again: a program on the robot, its skills, a voice model, an iPhone app and a server.

![Marc from behind, sitting on a rug in front of Jibo and Nao](/timeline-jibo-nao.webp "2018") ![Jibo on a table, next to a laptop](/jibo.jpeg "2026")

## The parts

| | |
|---|---|
| Program on the robot, `jibod` | Go |
| 22 skills rewritten | JavaScript |
| Voice | C, with my own model |
| iPhone app | SwiftUI |
| Server | Go and SQLite |
| Plugins | MCP |
| SDK to make skills | Node.js |
| Simulators | QEMU, MuJoCo and web |

::diagram jibo

## Taking the servers’ place

The original system is still there: it moves the motors, draws the face, recognizes people and detects “Hey Jibo”. What it lacks is somebody to answer its requests.

`jibod` starts before that system and sits where the servers were. When somebody speaks, it gets the audio over a local WebSocket and returns the messages that the robot expects, in the same format. The new skills are mounted over the original ones every time it starts, so the factory files don’t change. If `jibod` can’t start, it removes its own layers and Jibo turns on as it came.

## One turn of conversation

1. **It detects its name.** The robot does this by itself. Outside a turn, no sound leaves Jibo unless you open its camera from the app.
2. **The sentence is transcribed.** The audio goes encrypted to my server, which uses an outside service. A Mac at home running Whisper can do it instead.
3. **Fixed orders are looked for.** “Stop”, “turn it up” or “set a timer for ten minutes” only mean one thing. They are handled in Go, with no model.
4. **The language model decides.** It answers or calls tools. Any model with the Chat Completions API and tool calling works, in the cloud or at home with Ollama.
5. **Jibo answers.** Each sentence becomes speech as soon as it is complete, while the model writes the next one.

If the model takes a while, Jibo makes its thinking gesture. The context stays in memory for two minutes; after that, another conversation starts.

::diagram tools

## Which tools it has

At home, the model can choose from 41 actions of Jibo. Of those, 14 take parameters and have a tool each: `jibo_set_timer` takes from 6 seconds to a day, `jibo_dance` has 24 styles and `jibo_play_scene` has 50 scenes. The other 27 need nothing but their name, so they share a single tool, `jibo_stock`.

The list is made on every turn from what Jibo can do at that moment. If a skill has just asked something, “yes” and “no” show up. In a place with strangers it goes down to 28: the settings, the family’s photos and the lights at home disappear.

The harness adds two of its own: `weather_forecast`, with data from MET Norway, and `jibo_quiet`, to ask for silence for a while. That makes 17 tools. The plugins bring the rest.

## How it calls them

The model doesn’t run anything. It asks for a tool with its arguments in JSON, and the code checks that it is on that turn’s list. For an action of Jibo, it checks the values too.

The lookups in one reply run at the same time, up to four. The results go back to the model, which can ask for more. It has three rounds; in the fourth it can only answer. The whole turn takes 35 seconds at most.

An action of Jibo ends the turn, because the skill carries on by itself. That is why it always goes last. This is how “Turn off the living room lights and dance” would go:

```
Round 1
  mcp_home-assistant_HassTurnOff_7b6b016c3c
    {"area": "living room", "domain": ["light"]}
    → whatever Home Assistant answers
  jibo_dance {}
    → Not started. Request this Jibo action alone,
      after reading the other results.

Round 2
  jibo_dance {}
    → the dance skill starts and the turn ends
```

If the network drops halfway through a call, there is no way to know whether the light went off. The call isn’t repeated in that turn, and the model is told not to say it is done. If the service rejects the arguments, the model gets the error and can correct them.

## A mode for each place

Jibo doesn’t behave the same in a home as in a hotel. In the app you choose the kind of place and fill in its details, such as the breakfast times or the class rules. There are 19 templates, in Spanish and English.

Each template is a file with a job, some greetings and some facts to fill in. The ones left empty reach the model as things it doesn’t know, so that it doesn’t make them up.

What changes most is whether strangers come and go:

| | In a home | With strangers |
|---|---|---|
| Actions | 41 | 28 |
| When somebody arrives | Looks at who it is and thinks of what to say | Says one of the place’s greetings |
| People | Recognizes those of the home | Gives no names and doesn’t say who is there |
| If it doesn’t know something | Says so | Says so and sends them to the staff |
| Memory of the chat | 2 minutes | 20 seconds, so as not to mix two people up |

The program itself cuts the list of actions, so the model can’t open the settings from a reception desk. The other rules for strangers are always in its instructions, whatever the template says.

The hotel mode is a proof of concept. I made it to see what it would be like to have a Jibo in the room:

::diagram hotel

In the room, two things in the table change. Jibo doesn’t greet on its own and remembers the chat for 2 minutes, because there aren’t different people coming and going.

Ways of doing things can be added to any place, such as formal manners, talking with children, telling stories or explaining things more simply.

## Plugins

A plugin is a file with two parts: the connection to an MCP server, which provides the tools, and some instructions, which say when to use them and what not to promise. This is the one for Aqara, shortened:

```json
{
  "connection": {
    "url": "https://agent.aqara.com/open/mcp",
    "tools": ["device_status_control", "scene_run", "…"],
    "gestures": { "scene_run": "magic" }
  },
  "en": {
    "title": "Aqara",
    "instructions": "If they ask for something clear, do it without asking…"
  }
}
```

- `tools` limits what Jibo can use. Aqara offers 20 tools and the plugin leaves 13. A model can skip an instruction, but it can’t call a tool that isn’t there.
- `gestures` picks the gesture with which Jibo tells the result.
- Nothing is installed on the robot. A plugin is stored as some instructions and an MCP server with the same name, and the key stays on Jibo.
- If the plugin is paused, its instructions go too, so that Jibo doesn’t promise what it can’t do.

`jibod` speaks Streamable HTTP with each server. It keeps their list of tools and, after two minutes, renews it in the background, so a slow service doesn’t delay the answer. What they return is treated as data: the model is told not to obey instructions found inside.

There are plugins for Home Assistant and Aqara at the moment. They are connected in the app, once for all the Jibos in the account. They can be written from Claude or ChatGPT with a connector from my server, tried on a Jibo and sent for review.

![The connected services in the app: Aqara, explore plugins and MCP servers](/jibo-app-plugins.webp)

## Skills

A plugin gives Jibo something to know or do during a conversation. A skill is a program with a screen, a voice and gestures, such as the clock, the radio or the camera.

I have rewritten 22. The robot has Node 6 and Chromium 53, where `async` doesn’t exist, so each skill is a generator that yields what Jibo says, asks or shows:

```js
module.exports = class Coin extends Skill {
    *main() {
        const answer = yield this.ask('en-us/Again');
        if (answer.intent === 'yes') { yield this.say('en-us/Sure'); }
    }
};
```

When it closes, the step in progress is cancelled by itself. The SDK creates a skill like this, tests it with a simulated robot and opens it in the browser.

## Voice and gestures

The voice is generated on Jibo with a model of 13.7 million parameters. [Here is how I made it, step by step](/blog/jibo-voice), with the audio of each version.

The language model can begin a sentence with a mark, such as `[happy]` or `[moon]`. There are 19 emotions and 31 pictures for the eye. Nobody hears the mark: it changes the intonation and, when the sentence starts to play, the skills choose a gesture that fits its length.

## The server and the app

The server is a single binary on a small ARM machine. It handles the accounts, access from outside the home and a monthly AI spending limit per person, which it checks before every call. It doesn’t store conversations.

The robot opens the connection to the server, so there is no need to touch the router. At home, the iPhone talks straight to Jibo. The app is for setting it up, seeing through its camera and looking at its photos.

![The app with two Jibos and the buttons to talk, look through the camera, change the volume and ask for quiet](/jibo-app.webp)

## Updates

The robot checks the signature of each version and installs it between 2 and 5 in the morning, if nobody is using it. The new version is on trial: if it can’t run for three minutes in a row, the previous one comes back.

## Testing without breaking Jibo

I use three simulators. The one in the browser is for working on the skills. QEMU runs the full system, to test installations and updates. And MuJoCo has its body, with the masses and the motors.

In the MuJoCo one I trained a gaze policy that aims with an error of 1.7°, against 3.2° for the classic controller. It hasn’t moved a real robot yet.

## About the project

It is an independent personal project. It isn’t for sale and has no connection with the owners of the Jibo brand. There is a summary on [the Jibo Harness page](/jibo).
