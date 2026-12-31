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
- ESLint 10
- CSS

## Folder / Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
├── .prettierrc
├── LICENSE
├── README.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── public/
│   └── assets/
│       ├── *.mp3
│       └── *.svg
├── src/
│   ├── components/
│   │   ├── App.tsx
│   │   ├── Blessings.tsx
│   │   ├── BlessingsChoice.tsx
│   │   ├── Boot.tsx
│   │   ├── CardEntrance.tsx
│   │   ├── ExpandIcon.tsx
│   │   ├── Explorer.tsx
│   │   ├── Family.tsx
│   │   ├── FamilyList.tsx
│   │   ├── FileIcon.tsx
│   │   ├── Fireworks.tsx
│   │   ├── Invitation.tsx
│   │   ├── Pane.tsx
│   │   ├── Petals.tsx
│   │   ├── Readme.tsx
│   │   ├── RouteMap.tsx
│   │   ├── Schedule.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SourceView.tsx
│   │   ├── StageCard.tsx
│   │   ├── StageLog.tsx
│   │   ├── StatusBar.tsx
│   │   ├── TabBar.tsx
│   │   ├── Terminal.tsx
│   │   ├── TitleBar.tsx
│   │   ├── ToolBar.tsx
│   │   ├── TourBar.tsx
│   │   ├── Venues.tsx
│   │   └── index.ts
│   ├── constants/
│   │   └── index.ts
│   ├── css/
│   │   └── style.css
│   ├── enums/
│   │   ├── EInvitationLine.ts
│   │   ├── ESlide.ts
│   │   ├── ESourceKind.ts
│   │   ├── EStageStatus.ts
│   │   ├── ETab.ts
│   │   ├── ETour.ts
│   │   ├── EVenue.ts
│   │   ├── EViewMode.ts
│   │   └── index.ts
│   ├── hooks/
│   │   ├── index.ts
│   │   ├── useApp.ts
│   │   ├── useBoot.ts
│   │   ├── useFireworks.ts
│   │   ├── useGuest.ts
│   │   ├── useMusic.ts
│   │   ├── useNavigation.ts
│   │   ├── useNow.ts
│   │   ├── usePipeline.ts
│   │   ├── useRoute.ts
│   │   ├── useTour.ts
│   │   └── useTypewriter.ts
│   ├── interfaces/
│   │   ├── IBootLine.ts
│   │   ├── ICommit.ts
│   │   ├── ICountdown.ts
│   │   ├── ICouple.ts
│   │   ├── IFamilyPair.ts
│   │   ├── IInvitationLine.ts
│   │   ├── IMapLabel.ts
│   │   ├── IMapLayout.ts
│   │   ├── IMapRect.ts
│   │   ├── IParticle.ts
│   │   ├── IPipeline.ts
│   │   ├── IPoint.ts
│   │   ├── IRoute.ts
│   │   ├── ITab.ts
│   │   ├── IVenue.ts
│   │   ├── IWeddingEvent.ts
│   │   └── index.ts
│   ├── static/
│   │   └── index.ts
│   ├── theme/
│   │   ├── color.ts
│   │   ├── index.ts
│   │   └── motion.ts
│   ├── type/
│   │   └── index.ts
│   ├── utils/
│   │   ├── Base64Utils.ts
│   │   ├── DateUtils.ts
│   │   ├── GuestUtils.ts
│   │   ├── JsonUtils.ts
│   │   ├── LayoutUtils.ts
│   │   ├── MapUtils.ts
│   │   ├── ScrollUtils.ts
│   │   ├── SourceUtils.ts
│   │   ├── StringUtils.ts
│   │   └── index.ts
│   └── index.tsx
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

Vite starts the local development server and prints the local address in the terminal.

## Environment Variables

No environment variables are required or referenced by this project.

## Available Scripts / Usage

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run strict TypeScript compilation and create the production build in `dist` |
| `npm run lint` | Run ESLint across TypeScript and TypeScript React files |
| `npm run preview` | Preview the production build locally |

The GitHub Actions deployment workflow runs `npm ci` followed by `npm run build`.

## Deployment

The repository uses a GitHub Actions workflow that deploys the Vite build output to GitHub Pages. A deployment runs on pushes to `main` and can also be started manually from the Actions tab.

## Production URL

https://rajparsaniya.github.io/wedding-invitation-dev
