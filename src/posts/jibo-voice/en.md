---
title: How I made Jibo’s voice, step by step
description: A 27 MB TTS that speaks Spanish and English inside the robot, on a 2014 chip. What I changed in each version and how it sounded, with the audio.
date: 2027-01-01
kicker: Jibo Harness
cover: /jibo.jpeg
---

## What I was after

Jibo is a social robot that stopped holding conversations when its servers shut down. I got one in June 2026 and I’m making [the software it is missing](/jibo).

I wanted a voice that spoke Spanish and English and was generated on the robot itself. Its processor is an NVIDIA Tegra K1 with four 32-bit ARM cores, and it shares its 2 GB of memory with the face, the motors and the camera.

![Jibo on a table, next to a laptop](/jibo.jpeg "2026")

## 1. Describing the voice

I started with a text: a young man with a light tenor voice, warm, curious and with a smile you can hear. Qwen3-TTS, an open voice model, made up a voice from that description. I used no recordings of any person or of the original Jibo.

## 2. Raising it three semitones

It sounded like an adult, and Jibo is small. I raised it three semitones, moving the pitch and the timbre together. This is the same recording, before and after.

::clip /voice/steps/pitch-before.m4a | Before | The voice as it came out of the description
::clip /voice/steps/pitch-after.m4a | After | Three semitones higher

## 3. Teaching it to a small model

Qwen3-TTS takes about 4 GB on my Mac, so it doesn’t fit in Jibo. I used it as a teacher: it read thousands of sentences in that voice, 8.5 hours of audio, and with them I trained a model of my own with 13.7 million parameters. The teacher has around 600 million.

## 4. The first version sounded like a bad line

After 16 minutes of training you could understand it, but it seemed to be calling from a phone with poor reception. When I measured it, there was more noise and fewer harmonics between 1 and 4 kHz than in the teacher’s voice. A network this small doesn’t draw them precisely.

## 5. The harmonics, with a formula

I changed how the sound is made. A formula generates a train of pulses with every harmonic of the pitch, and there is separate noise for breath and consonants. The network only gives both of them their timbre. The bad-line noise went away.

## 6. The improved version

The voice worked, but it failed at specific things. It misread “I’m” and “don’t”, and also accented names, phone numbers and English words inside a Spanish sentence. I fixed that and trained it for 10,000 more steps with sentences it hadn’t practised, such as answers of one or two words.

Then it read a set of test sentences 600 times, and a speech recognizer transcribed them. These are the letters it got wrong:

| | |
|---|---|
| Spanish, before | 5.3% |
| Spanish, now | 2.9% |
| English, before | 7.0% |
| English, now | 3.8% |

Numbers don’t tell you whether a voice sounds good. To decide, I listened to three versions without knowing which was which, and picked this one.

::dark

## The same sentence in each version

“Did you know that octopuses have three hearts? I think that’s amazing.”

::clip /voice/steps/en-teacher.m4a | The teacher | Qwen3-TTS, on the Mac
::clip /voice/steps/en-first.m4a | The first one | 16 minutes of training
::clip /voice/steps/en-fixed.m4a | The one with the formula | Without the bad-line noise
::clip /voice/steps/en-current.m4a | The improved one | The one I use now

## How it sounds now

The same model speaks both languages.

::voice en

::voice es

## The numbers

| | |
|---|---|
| Parameters | 13,658,120 |
| File | 27.3 MB, with 16-bit weights |
| Audio | 24 kHz, mono |
| First sound on Jibo | about 0.5 s, with short sentences |
| Speed on Jibo | 0.65 s per second of speech |
| Training | 100,000 steps, on a Mac |

The engine is written in C with the processor’s NEON instructions and has no dependencies. The rest is on [the Jibo Harness page](/jibo): the robot’s software, the app and the server.
