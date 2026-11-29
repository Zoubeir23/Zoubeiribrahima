## What it is for

Most AI video tools give you a single clip from a sentence. OpenMontage (AGPL-3.0 license) does something else: it gives your AI assistant (Claude Code, Cursor, Copilot, Windsurf, Codex) the complete process of a production team. You describe the video in plain language, and the agent chains web research, the script, the scene plan, image generation, the voice, editing and rendering.

Two things set it apart:

- **It can edit real footage.** Next to videos made of animated images, it can build a video from free filmed footage (Pexels, Archive.org, NASA, Wikimedia Commons), sorted by meaning, then cut on a timeline.
- **You keep control.** The concept proposal, the script, the scene plan, the generated visuals and publishing stop until you have approved. The cost is estimated before each expense.

## The types of videos

Each type is a complete "pipeline", from the idea to the final file:

| Pipeline | What it produces |
|---|---|
| Animated Explainer | An explainer video with research, voice, visuals and music |
| Animation | Motion design, animated text |
| Avatar Spokesperson | An avatar-based presenter |
| Cinematic | Trailers, teasers, mood montages |
| Clip Factory | A series of short, ranked excerpts drawn from a long source |
| Documentary Montage | A thematic montage of free filmed footage |
| Hybrid | Your footage plus generated visuals in support |
| Localization & Dub | Subtitle, dub and translate an existing video |
| Podcast Repurpose | Podcast excerpts turned into video |
| Screen Demo | Clean software demonstrations |
| Talking Head | Videos centered on a person talking |

## 1. Install

You need:

- Python 3.10 or later.
- FFmpeg (for example `brew install ffmpeg` on Mac).
- Node.js in a patched version: 22.23.4 or later, 24.22.1 or later, or 26.12.1 or later.
- An AI coding assistant, such as Claude Code.

Then in your terminal:

```bash
git clone https://github.com/OpenMontageInc/OpenMontage.git
cd OpenMontage
make setup
```

Open the folder in your assistant, and ask for what you want.

## 2. Your first video, without an API key

After `make setup`, you already have free tools: an offline voice (Piper TTS), archives of free footage, rendering with Remotion or HyperFrames, FFmpeg for encoding and word-by-word subtitles. Try:

```text
Make a 45-second explainer video on why the sky is
blue, with a voiceover and subtitles.
```

For the "real footage" path without paying for generation:

```text
Make a 90-second documentary montage on the mood of a city at 4 in the
morning. Use only real filmed footage, no voiceover, with an elegiac
tone and music.
```

## 3. Start from a video you like

Paste the address of a YouTube video, a Short, a Reel or a TikTok, or give a local file. The agent analyzes the transcript, the rhythm, the scenes and the style, then proposes two or three different concepts, the realistic tool path, the estimated cost and a sample before the full production.

```text
Here is a YouTube Short I like. Make me something in the same spirit
(rhythm and hook), but about cryptography, for high school students.
```

The goal is to take inspiration from the structure, not to copy someone else's work: change the topic, the treatment and the text.

## 4. Add keys to go further

The more services you add, the more tools the agent has. Each key is optional: put the ones you have in the `.env` file of the project, created from `.env.example`.

```bash
PEXELS_API_KEY=your-key        # free footage and images
ELEVENLABS_API_KEY=your-key    # quality voice, music, effects
FAL_KEY=your-key               # images and video generation
```

Never publish this file: it contains your keys. If you have a graphics card, `make install-gpu` enables local video generation.

## 5. Follow and control the production

OpenMontage includes Backlot, a local dashboard that fills in during production: the steps, the script, the scenes being generated, the service choices and the spending. It also serves as a validation point: visual generation stops on a scene-by-scene board, so you approve before rendering.

```bash
python -m backlot open
```

On the budget side, three modes exist: `observe` (track only), `warn` (warn) and `cap` (strict limit). By default, the agent asks for confirmation above 0.50 dollars per action, with a total cap of 10 dollars, adjustable. For reference, the author reports videos at 1.33 dollars and at about 4 dollars with paid generation models.

Before showing you a video, the tool checks it (file reading, extracted frames, audio levels, subtitles) and refuses to present it if the check fails.

## To know before using it

- **Footage rights.** Pexels, Archive.org, NASA and Wikimedia each have their own conditions. Check those of what you publish, especially for commercial use.
- **The costs are real.** Paid generation models bill every call. Set the `cap` mode before letting the agent run alone.
- **AGPL-3.0 license.** You can use and modify it. If you offer a modified version as an online service, you must publish its code.
- **It runs with your assistant.** There is no software driving for you: it is your agent that reads the repository's instructions. Review what it proposes before approving a step.

Source: [github.com/OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage)
