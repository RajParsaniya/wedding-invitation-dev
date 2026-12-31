# Raj & Ruchita — Wedding Workspace

A responsive digital wedding invitation for Raj and Ruchita, presented as an interactive code-editor workspace. It includes a countdown, wedding invitation, event pipeline, venues and route map, family information, blessings, background music, fireworks, and an optional guided tour.

## Key Features

- Boot screen and animated workspace interface
- Personalized invitation details with guest-name support from the URL hash
- Live wedding countdown
- Wedding schedule with expandable event cards and an executable-style progress pipeline
- Venue cards with route map animations and direction links
- Family, maternal family, and relatives sections
- Blessings poem and attendance acknowledgement response
- Preview and source views for invitation content
- Keyboard and button navigation
- Guided auto-tour with rewind support
- Background music with play and pause controls
- Fireworks, petals, and motion effects
- Reduced-motion support

## Tech Stack

- React 19
- React DOM 19
- TypeScript 6
- Vite 8
- Motion 15
- CSS
- ESLint 10
- npm

## Folder / Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── assets/
│       ├── icon.svg
│       └── kesariya-flute.mp3
├── src/
│   ├── components/
│   ├── constants/
│   ├── css/
│   │   └── style.css
│   ├── enums/
│   ├── hooks/
│   ├── interfaces/
│   ├── static/
│   ├── theme/
│   ├── utils/
│   └── index.tsx
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Prerequisites

- Node.js 20
- npm

## Local Installation & Setup

Run these commands from the repository root:

```bash
npm ci
npm run dev
```

## Environment Variables

No application-specific environment variables are required. The app uses Vite's built-in `BASE_URL` value for the background music asset path and configures the deployment base through `vite.config.ts`.

## Available Scripts / Usage

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run the TypeScript project build and create the production bundle |
| `npm run lint` | Lint the project with zero warnings allowed |
| `npm run preview` | Preview the built production bundle locally |

The GitHub Actions workflow also uses `npm ci` and `npm run build` for deployment. It is triggered by pushes to `main` and by manual workflow dispatch.

## Deployment

The project is deployed with GitHub Pages through `.github/workflows/deploy.yml`. The workflow runs on Node.js 20, installs dependencies with `npm ci`, builds the Vite application, uploads the `dist` directory, and deploys it to the GitHub Pages environment.

## Production URL

https://rajparsaniya.github.io/wedding-invitation-dev/
