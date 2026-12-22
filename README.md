# KAMIOPS / Retrodelic

Personal resume/portfolio site for **Kamyar Zarefar** (Linux SysAdmin / DevOps Engineer).

Theme/vibe inspired by the **AWGE** website aesthetic (CRT TV frame, lo-fi/glitch, Press Start 2P), rebuilt as a personal resume site.

## Stack

- **Astro** (static output)
- **TypeScript**
- **HTML/CSS**
- **Vanilla JS** effects (loader, CRT/turn-on feel, terminal typing, Web Audio beeps, Konami code)

## Project structure

```text
.
├── src/
│   ├── data/resume.ts        # resume content (edit this)
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro
│   ├── scripts/main.ts       # UI effects / interactions
│   └── styles/global.css
├── public/
├── Dockerfile                # static build + nginx
├── docker-compose.yml        # for server deploy (joins existing stuvo_stuvo network)
├── astro.config.mjs
└── package.json
```

## Edit content

Update `src/data/resume.ts` for:

- `experience`
- `education`
- `languages`
- `contact`
- `skillData`

## Local dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Static output goes to `dist/`.

## Docker

```bash
docker compose up -d --build
```

The compose file is configured to attach to the existing external Docker network `stuvo_stuvo` (server setup) and serve the static site via Nginx inside the container.
