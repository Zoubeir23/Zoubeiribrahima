## What it is for

Sometimes showing the screen is faster than writing ten messages: a demo for a client, a bug to reproduce, a tutorial, a code explanation, a mockup review. Cap, published by Cap Software, is a free alternative to Loom. It records your screen, your camera and your microphone, then gives you a link to share or a video to export. It works on macOS, Windows and Linux, with a web dashboard to find, share and manage your recordings.

What it offers:

- **Two recording modes.** Instant mode uploads the video while you record: the share link is ready as soon as you stop. Studio mode records locally then opens an editor (backgrounds, zooms, cutting, subtitles, export settings).
- **Teamwork.** Comments, reactions, transcripts, viewing statistics and team spaces.
- **Cap AI.** Titles, summaries, clickable chapters, subtitles and transcripts generated automatically.
- **Import from Loom.** You can import your existing Loom videos into Cap.
- **Control of your data.** You choose where your videos live (see below).

## 1. Get started

1. Download Cap at cap.so/download (macOS, Windows or Linux).
2. Sign in or create an account.
3. Choose Instant mode or Studio mode.
4. Record your first video.
5. Share the link, export the file, or keep it local.

The complete documentation is at cap.so/docs.

## 2. Where your videos live

Cap does not lock your workflow in a black box. Four possibilities:

- **Cap Cloud**, the hosted service, for the fastest experience.
- **Your own S3-compatible storage**: AWS S3, Cloudflare R2, Backblaze B2, MinIO, Wasabi or another.
- **Your own domain name** for the share pages.
- **Complete self-hosting**: web application, API, database, media server and object storage, with Docker Compose.

Videos can be shared publicly or privately, with a password, on your domain, or stay outside the hosted infrastructure.

## 3. Host it at home

You need Docker with Compose. First get the code:

```bash
git clone https://github.com/CapSoftware/Cap.git
cd Cap
```

**Change the secrets before the first launch.** By default, the Compose file uses credentials known to everyone (database, MinIO storage, session signing). It also publishes the application on port 3000, MinIO on port 9000 and its admin console on port 9001, on all network interfaces. On a server reachable from the Internet, someone could therefore get in before you have configured everything. Create a `.env` file at the root of the project with your own values, and never publish it:

```bash
MYSQL_PASSWORD=a-long-password
MYSQL_ROOT_PASSWORD=another-long-password
MINIO_ROOT_USER=an-identifier-of-your-own
MINIO_ROOT_PASSWORD=yet-another-long-password
NEXTAUTH_SECRET=a-random-value
MEDIA_SERVER_WEBHOOK_SECRET=another-random-value
```

For random values, `openssl rand -hex 32` generates one. On a personal computer for a simple test, avoid running the service on a public network (a coffee shop Wi-Fi, for example). Then run:

```bash
docker compose up -d
```

Cap is then available at `http://localhost:3000`. As long as email sending is not configured, the sign-in links appear in the logs of the service:

```bash
docker compose logs cap-web
```

To connect the desktop application to your server, enter its address in **Settings, Cap Server URL**. The repository also offers a one-click deployment on Railway, and a file for Coolify.

**For production**, the repository additionally asks you to configure the public addresses, before opening the server to the Internet:

```bash
CAP_URL=https://cap.yourdomain.com
S3_PUBLIC_URL=https://s3.yourdomain.com
```

The self-hosting guide details email sending, AI providers, SSL, storage, production hardening and troubleshooting. For a single-owner instance behind a proxy that authenticates, a dedicated page explains trusted proxy authentication.

## 4. How I would use it

For a freelancer, Cap is mainly useful to:

- Show a client the progress of a site, without a meeting.
- Document a bug with visible steps, rather than screenshots.
- Record a product demo or a tutorial and share it with a simple link.

These are my ideas of use, not the repository's. Test first with a short video to check the quality of the capture and the sound.

## Precautions

- **A screen recording shows everything.** Notifications, tabs, typed passwords, open emails: close what is private before recording, and review the video before sharing a public link.
- **Choose the visibility of the link.** Public, private or protected by a password: think about it for each video that contains client information.
- **Cap Cloud is a hosted service with prices.** The pricing page is at cap.so/pricing. The free application and self-hosting do not depend on this service.
- **License.** Most of the code is under AGPL-3.0: you can host it, use it and modify it, but if you offer a modified version as an online service, you must publish its code. The `cap-camera` and `scap` module families are under the MIT license, and third-party components keep their original license.
- **The project moves fast.** The latest version (0.6.3) dates from November 11, 2026. Read the documentation before updating an instance.

Source: [github.com/CapSoftware/Cap](https://github.com/CapSoftware/Cap)
