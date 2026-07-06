# AI Study Assistant

A production-ready **AI-powered study assistant** mobile app built with React Native (Expo) and TypeScript. Scan homework, get step-by-step AI solutions, chat with an AI tutor, study with flashcards, take quizzes, and track your progress — all in a modern, Apple-inspired UI with full dark-mode support.

## Highlights

- Expo SDK 57 · React Native 0.86 · React 19 · TypeScript (strict)
- **Expo Router** file-based navigation with typed routes + protected route groups
- **NativeWind** (Tailwind CSS) design system with light/dark theming via CSS variables
- **React Query** for server state · **Zustand** for global state
- **React Hook Form + Zod** for type-safe forms & validation
- **Axios** reusable API layer with interceptors + mock mode (backend-ready)
- **MMKV** (fast local storage) + **Expo Secure Store** (encrypted tokens)
- **Reanimated** + **Gesture Handler** for buttery animations
- **i18n** (English + Vietnamese) with typed translation keys
- Complete design system: Button, Card, Input, Modal, Bottom Sheet, Toast, Avatar, Badge, Progress Bar, Skeleton, Empty State
- ESLint + Prettier + Husky (pre-commit) + folder aliases

## Tech Stack

| Concern           | Library                                        |
| ----------------- | ---------------------------------------------- |
| Framework         | Expo SDK 57, React Native 0.86                 |
| Navigation        | Expo Router                                    |
| Styling           | NativeWind (Tailwind CSS)                      |
| Server state      | TanStack React Query                           |
| Global state      | Zustand                                        |
| Forms             | React Hook Form + Zod                          |
| Networking        | Axios                                          |
| Storage           | react-native-mmkv, expo-secure-store           |
| Animations        | react-native-reanimated, react-native-gesture-handler |
| i18n              | i18next, react-i18next, expo-localization      |
| Tooling           | ESLint, Prettier, Husky, lint-staged           |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env   # then edit values as needed

# 3. Start the dev server
npm start
```

> **Note:** This project uses native modules (MMKV, Camera, Reanimated) that are **not available in Expo Go**. Create a development build to run on a device/simulator:
>
> ```bash
> npx expo prebuild            # generate native projects
> npm run android   # or: npm run ios
> ```

## Scripts

| Script              | Description                          |
| ------------------- | ------------------------------------ |
| `npm start`         | Start the Expo dev server            |
| `npm run android`   | Run on Android                       |
| `npm run ios`       | Run on iOS                           |
| `npm run web`       | Run in the browser                   |
| `npm run lint`      | Lint the source                      |
| `npm run lint:fix`  | Lint and auto-fix                    |
| `npm run format`    | Format with Prettier                 |
| `npm run typecheck` | Type-check with `tsc`                |
| `npm run prebuild`  | Generate native `ios`/`android` dirs |

## Project Structure

```
src/
  app/                 # Expo Router routes (thin, delegate to features)
    (auth)/            # welcome, login, register, forgot-password
    (tabs)/            # home, flashcards, quiz, progress, profile
    scanner, ai-solution, ai-chat, premium, +not-found
  components/
    ui/                # Design system (Button, Card, Input, Modal, ...)
    common/            # Screen, Header, Section, TabBar, ListRow, ...
  features/            # Feature-based modules (screens + hooks + api + components)
    auth/ home/ scanner/ ai-solution/ ai-chat/
    flashcards/ quiz/ progress/ premium/ profile/
  services/
    api/               # Axios client, endpoints, token store, mock helpers
    storage/           # MMKV + Secure Store wrappers
    auth/              # Auth service (mock + HTTP implementations)
    mock/              # Seed data for the mock API
  hooks/               # Reusable hooks (usePressScale, useDebounce)
  lib/                 # env, i18n, query-client, theme, stores, providers
  constants/           # colors, theme tokens, animations, routes
  types/               # Shared TypeScript types
  utils/               # cn, formatters, id
  assets/              # Icons & images
```

### Architecture principles

- **Feature-based** modularity — each feature owns its screens, hooks, API and components.
- **Thin route files** — `src/app/*` files just re-export a feature screen, keeping navigation declarative.
- **SOLID** — services expose interfaces (e.g. `AuthService`) so implementations (mock ↔ HTTP ↔ Supabase/Firebase) are swappable without touching UI.
- **Single source of truth** — theme tokens live in `constants/theme.ts` + `global.css`; routes in `constants/routes.ts`.
- **No duplicated UI** — shared primitives (`Screen`, `Header`, `Section`, design-system components) are reused everywhere.

## Path Aliases

Configured in `tsconfig.json` (resolved by Metro automatically):

```
@/*           → src/*
@components/*  @features/*  @services/*  @hooks/*
@lib/*  @constants/*  @types/*  @utils/*  @assets/*
```

## Theming

The app supports **System / Light / Dark** modes (see Profile → Appearance). Theme tokens are driven by CSS variables in `src/global.css` and synced to NativeWind via `ThemeProvider`. Use semantic classes (`bg-background`, `text-foreground`, `bg-surface`, `text-muted`, `border-border`, `bg-primary`) so components adapt automatically.

- Primary color: `#6366F1`
- Default rounding: `20px` (`rounded-2xl`)

## Environment Configuration

Public variables (bundled into the app) are prefixed `EXPO_PUBLIC_` and validated with Zod in `src/lib/env.ts`:

| Variable                       | Description                              |
| ------------------------------ | ---------------------------------------- |
| `EXPO_PUBLIC_APP_NAME`         | Display name                             |
| `EXPO_PUBLIC_ENV`              | `development` \| `staging` \| `production` |
| `EXPO_PUBLIC_API_URL`          | Backend base URL                         |
| `EXPO_PUBLIC_ENABLE_MOCK_API`  | `true` to use built-in mock data         |
| `EXPO_PUBLIC_SENTRY_DSN`       | Optional analytics DSN                   |

## Backend Integration (Supabase / Firebase ready)

The app ships with a **mock API** (`EXPO_PUBLIC_ENABLE_MOCK_API=true`) so it runs end-to-end with no backend. To connect a real backend:

1. Set `EXPO_PUBLIC_ENABLE_MOCK_API=false` and `EXPO_PUBLIC_API_URL`.
2. Implement the service contracts (e.g. `AuthService` in `src/services/auth/auth.service.ts`). Each feature's `api.ts` already branches between mock and HTTP — or swap in a Supabase/Firebase client behind the same interface.
3. Tokens are persisted securely via `tokenStore` (Secure Store) and auto-attached by the Axios request interceptor.

## Quality

- `npm run typecheck` — strict TypeScript, passes clean
- `npm run lint` — ESLint (expo config + prettier), passes clean
- Husky runs `lint-staged` on commit (ESLint --fix + Prettier)

## License

MIT
