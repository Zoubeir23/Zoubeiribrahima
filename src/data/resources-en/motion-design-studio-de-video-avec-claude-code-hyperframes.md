## Motion design, in two minutes

Motion design is graphics that move: a title that builds itself letter by letter, a logo that bounces, a button that reacts to a click, a launch video where each element arrives with weight. You see it in product launch videos, reels and modern sites.

For a long time, you needed editing software and years of practice. With Claude Code, you describe what you want, the agent writes the animation code and turns it into a video. This guide installs the basics (Hyperframes and FFmpeg), explains what you must prepare yourself (references and brand guide), then gives ready-to-paste prompts.

## Where each piece comes from

- **Hyperframes**, by HeyGen, Apache-2.0 license: [github.com/heygen-com/hyperframes](https://github.com/heygen-com/hyperframes). A free video editor where you write HTML to get a video, designed for agents.
- **Open Design**, Apache-2.0 license: [github.com/nexu-io/open-design](https://github.com/nexu-io/open-design). A design workspace where the agent creates animations, prototypes and sites.
- **FFmpeg**: the free tool that assembles and encodes videos.
- **ElevenLabs**: a synthetic voice service, with its official MCP server.
- **The prompts**: rephrasings in my own words, adapted from a document of motion design prompts. I keep the method (analysis, approved storyboard, animation) and I write it my own way.

Descriptions reviewed in the repositories on November 29, 2026.

## 1. Install Hyperframes

You need Node.js 22 or more recent, and FFmpeg (next step). To give the skills to Claude Code:

```bash
npx skills add heygen-com/hyperframes
```

In the menu that opens, choose "Core Skills". Another path, the Claude Code plugin:

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

Once the plugin is installed, the command is called `/hyperframes:hyperframes`. For a video project by hand, without an agent:

```bash
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

`preview` opens a preview in the browser, `render` produces the MP4 file. If you prefer an interface with no code, HeyGen also offers the Hyperframes Studio application, with a free plan.

## 2. Install FFmpeg

Hyperframes needs it to make the MP4. On Mac, with Homebrew:

```bash
brew install ffmpeg
```

On Linux (Debian, Ubuntu):

```bash
sudo apt install ffmpeg
```

On Windows, follow the links of the download page of [ffmpeg.org](https://ffmpeg.org/download.html). In every case, check that the command answers:

```bash
ffmpeg -version
```

## 3. Prepare what Claude cannot guess

Two things make the difference between a "generated" video and a video that looks like you. They depend on you.

**Examples to imitate.** Gather three to five motion design videos or images that you find beautiful: screenshots, links, excerpts. Give them to Claude and first ask it to describe what it likes: palette, materials, rhythm, fonts, camera movements. It takes inspiration, it does not copy.

**Your brand guide.** Write it down before launching anything:

```text
Brand: [name]
Colors: primary [#code], secondary [#code], background [#code], text [#code]
Fonts: headings [name], body [name]
Logo: [attached SVG or PNG file]
Tone: [premium and calm / energetic / educational]
To avoid: [colors, effects, words]
```

Without it, Claude invents a brand. With it, every video keeps the same colors and the same voice.

## 4. The tools, by use

| Need | Tool | What it does |
| --- | --- | --- |
| Launch video or demo | Hyperframes | Creates a video from your site, a script or a screen recording. |
| Edit your own videos | Hyperframes | Takes your raw footage, adds animated subtitles, text and music. |
| Remake a video you like | `/reverse-any-video` (Hyperframes) | Rebuilds a reference video, which you then adapt to your brand. |
| Series of explainer videos | `/style-sampling` (Hyperframes) | Proposes five proven series styles. |
| Animation from Figma | `/figma` (Hyperframes) | Starts from a Figma mockup. |
| Prototypes, sites, motion | Open Design | A local workspace where the agent creates animations and prototypes. |
| Voiceover | ElevenLabs via MCP | The agent generates a synthetic voice for your video. |

The `/reverse-any-video`, `/style-sampling` and `/figma` skills are described in the Hyperframes README. Other community skills exist: review them before installing.

## 5. Open Design

Open Design is used as a desktop application (Mac, Windows) or directly in your agent. To connect it to Claude Code:

```bash
od mcp install claude
```

On Mac, the `od` command may refer to an unrelated system tool. In that case, open "Settings" then "MCP server" in the application and copy the snippet indicated.

## 6. Add voiceovers with ElevenLabs

ElevenLabs itself explains how to connect its MCP server to your agent: Claude, Codex, Cursor or any other MCP client. Follow the official page, it is up to date: [ElevenLabs hosted MCP server documentation](https://elevenlabs.io/docs/agents-platform/operate/hosted-mcp).

What to know beforehand: the local ElevenLabs MCP server is abandoned in favor of a hosted server, which authenticates through OAuth, without you copying a key. Once connected, ask for a voiceover for your script. ElevenLabs credits are required: check your plan before generating long tracks.

## 7. The prompts to paste

All follow the same method: **analyze, have six images approved, then animate**. Never let Claude animate before you have approved the still images: that is where you correct the fastest.

**Launch video of a product**

```text
Create a 30-second launch video for [product: one sentence].
Format 3840x2160, 30 frames per second, MP4.

Here are my references: [attached images]. Here is my brand guide: [paste it].

Step 1, analysis. Describe what the references have in common: palette, materials,
lighting, fonts, composition. Propose six scenes and a simple 3D logo that returns
in each one. Write no code.
Step 2, storyboard. Produce six still images, one per scene, check them at full size
(overlapping text, dull colors, cut-off elements), fix, then wait for my approval.
Step 3, animation, only after my approval. First give the timing of each scene.
Elements arrive with a spring effect, never sliding at constant speed.
Text comes out of a blur, word by word. Each scene contains an interaction (click, ripple,
state change). The scenes connect to each other, with no simple fade.

Deliver the 4K file and a 1080p preview.
```

**Reel from a video where you talk to the camera**

```text
Turn my video into a vertical 9:16 reel with a professional studio look.
Topic: [topic]. Accent color: [#code]. Final call to action: [text].

1. Analyze the video: duration, framing, where my head and my hands are.
   Transcribe what I say with the timing of each word.
2. Propose six short shots (about 2.5 seconds), alternating: me with a giant word
   placed behind me, fully 3D shots, a tight shot with text next to me.
   A single idea per shot.
3. Subtitles on one line, at the bottom, never over my face, one word highlighted.
4. Show six still images and wait for my approval before animating.

Keep my original audio, untouched.
```

**Sound design of an existing video**

```text
Add the sound design of the attached video with the attached sound effects.
Change neither the image nor the timing.

First watch the video, listen to each effect, then choose.
Sync each sound to what the viewer sees: the click on the frame where the button goes down,
the impact at the moment the movement stops. A single sound for a movement
that animates several elements.
Set the levels one by one, starting low. If an effect masks a word, lower or shorten
the effect, not the voice. Aim for a maximum peak of -1 dBTP.

Deliver the mixed video and a WAV file containing only the effects, synced to the video.
```

## 8. Check before publishing

Watch the whole video, with sound, on a phone. Check the legibility of the text, the colors of your brand guide and the rights of what you publish: music, synthetic voice, fonts. A logo or a brand that does not belong to you has no place in your video.

Sources: [Hyperframes](https://github.com/heygen-com/hyperframes) (Apache-2.0), [Open Design](https://github.com/nexu-io/open-design) (Apache-2.0), [ElevenLabs hosted MCP server](https://elevenlabs.io/docs/agents-platform/operate/hosted-mcp).
