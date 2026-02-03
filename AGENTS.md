# Repository Guidelines

## Project Structure & Module Organization
- `src/`: application source (domain, data, UI, shared).
- `App.tsx` and `index.ts`: app entry points.
- `assets/`: static assets (icons, images).
- `android/` and `ios/`: native projects for Expo run targets.
- `.maestro/`: E2E flows (Maestro).
- `coverage/`: Jest output (if enabled).

## Build, Test, and Development Commands
- `npm start`: run Expo dev server.
- `npm run ios`: build/run iOS app via Expo.
- `npm run android`: build/run Android app via Expo.
- `npm run web`: run Expo web dev server.
- We do **not** rely on EAS for builds or development.
- `npm test`: run Jest unit tests.
- `npm run test:e2e`: run Maestro E2E flows in `.maestro/`.
- `npm run lint`: type-check with `tsc --noEmit`.

## Coding Style & Naming Conventions
- Language: TypeScript (React Native).
- Indentation: 2 spaces (follow existing code style).
- File naming: `PascalCase` for components (e.g., `CalendarScreen.tsx`), `camelCase` for hooks/utilities (e.g., `useVoiceRecorder.ts`).
- Prefer functional components and hooks.
- Keep domain logic in `src/domain/`, data adapters in `src/data/`, and UI in `src/ui/`.

## Testing Guidelines
- Unit tests: Jest + `jest-expo`.
- E2E: Maestro flows in `.maestro/`.
- Naming: place tests alongside features or in a `__tests__` directory; use `*.test.ts` or `*.test.tsx`.
- Run unit tests with `npm test` and E2E with `npm run test:e2e`.

## Commit & Pull Request Guidelines
- Commit messages follow Conventional Commits (seen: `chore:`, `first commit`, `Initial commit`). Use types like `feat:`, `fix:`, `chore:`, `docs:`.
- PRs should include: summary, testing notes, and screenshots for UI changes (iOS/Android if applicable).
- Link related issues or tasks when available.

## Configuration & Secrets
- Firebase keys live in `src/data/adapters/firebase.ts`.
- RevenueCat keys live in `src/ui/context/SubscriptionContext.tsx`.
- Do not commit real secrets; use environment-specific placeholders.

## Architecture Overview
- Clean Architecture: domain (entities/use cases), data (repositories/adapters), UI (screens/components), shared (theme/hooks/services).
- Keep use cases pure and free of UI or framework dependencies.
