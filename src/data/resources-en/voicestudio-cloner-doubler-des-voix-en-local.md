## What it is for

VoiceStudio, published by debpalash (AGPL-3.0 license), is a voice studio that runs on your own computer, with no account. It presents itself as a free, local alternative to ElevenLabs, and covers 646 languages.

What you can do:

- **Clone a voice**: from a clean reference recording, it generates text read in a close voice.
- **Create a voice**: you describe it in words (gender, age, pitch, style, accent) and it generates it.
- **Dub a video**: translation and a voice fitted to the duration of the original, including with several speakers.
- **Dictate and transcribe**: a small floating dictation widget and local transcription.
- **Narrate**: stories, audiobooks and batch job queues.

Everything runs on your own hardware, with no account. The application asks you before downloading a model, and you choose the engines you need in the model manager (the default engine is OmniVoice, by k2-fsa).

## 1. Install

Choose according to your system.

**Mac** (macOS 13.3 or later, Apple Silicon chip), with Homebrew:

```bash
brew tap debpalash/tap
brew trust --cask debpalash/tap/voicestudio
brew install --cask debpalash/tap/voicestudio
```

**Windows** (10 or 11, 64-bit): download the installer from the Releases page of the repository.

**Linux** (64-bit): a `.deb` package, an AppImage, a Snap or an AUR package (`yay -S voicestudio-bin`) exist. On Ubuntu or Debian, for example, after downloading the `.deb`:

```bash
sudo apt install ./VoiceStudio-*-linux-x64.deb
```

The project also offers a one-command installation, which downloads a script and runs it. Read this script before launching it: running what you download without reading it is a risk, even when the publisher is serious. You can open it at `https://voicestudio.sh/install`, or in the repository (`scripts/install.sh`).

If macOS shows "VoiceStudio is damaged and cannot be opened", it is Gatekeeper blocking the application, not a broken download. The installation guide of the repository explains how to unblock it.

## 2. First try

Open **Voice cloning**, choose a voice or add a clean reference recording, write your text and start the generation. For a good clone, the reference must be clean, with no background noise.

## 3. Connect Claude to your studio

VoiceStudio embeds an MCP server, mounted on the local server of the application. There is nothing more to launch when the application is open. Declare it in Claude Code:

```bash
claude mcp add --scope user --transport http voicestudio http://localhost:3900/mcp/
```

Keep the trailing slash of the address. The application can also export a ready-made configuration for Claude Code, Cursor or Codex, in its **Integrations** section.

The tools offered to your agent: `generate_speech` (text to voice), `clone_voice`, `design_voice`, `describe_voice`, `transcribe` (audio to text), as well as `list_voices`, `list_languages` and `check_health`. You can then tell it:

```text
List my VoiceStudio voices, then generate a 30-second narration for my
presentation video with the one I choose, and give me the path of the
audio file.
```

Two useful settings, on the application's server side:

- `OMNIVOICE_MCP_OUTPUT_MODE=files` makes it write the audio files to disk instead of returning them in the conversation. It is lighter for your agent, which receives a path rather than a big block of data.
- `OMNIVOICE_MCP_BASE_PATH` defines a folder: it is the security boundary for everything that touches files. The agent can only read and write inside it. Without it, path arguments are refused.

On the first call of `generate_speech`, the default model is downloaded (about 2.3 GB). Install it first from the application to avoid a timeout.

The repository also offers skills for agents: `npx skills add debpalash/VoiceStudio`. It even provides a prompt to let an agent install the application, but read the installation page it follows before using it, because the agent runs commands on your machine.

## Voices, rights and responsibility

- **Clone a voice only with the agreement of its owner.** The project says so itself. Imitating someone without their consent can be illegal and cause harm.
- **The models have their own licenses.** The AGPL-3.0 license covers the application, including commercial use under its conditions. The model weights, the voices and the generated sounds each have their own license, which the model manager displays for each model.
- **Pro and Cloud are optional.** VoiceStudio Pro is a paid, closed version, for commercial work on several machines. VoiceStudio Cloud, a hosted API, is announced but not yet available. The free application remains free and local.
- **The project moves fast.** Read the installation page of the repository before updating, and if you come from a version 0.5.3 or older (the old application), install the new one separately.

Source: [github.com/debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio)
