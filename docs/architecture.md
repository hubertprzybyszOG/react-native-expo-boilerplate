# Architecture

This document describes the architecture and code organization patterns of this boilerplate. Keep it up to date as the project built on it grows.

## Project Structure

```text
project-root/
├── src/
│   ├── app/          # Expo Router route tree and layouts
│   ├── assets/       # Images, icons, splash assets
│   ├── constants/    # Runtime config and app constants
│   ├── modules/      # Feature modules and domain logic
│   └── theme/        # React Native Paper theme and tokens
├── docs/             # Project documentation
├── scripts/          # Helper scripts
├── .github/          # CI workflows
└── .husky/           # Git hooks
```

Add these folders under `src/` when they are first needed: `components/` (shared UI), `hooks/` (cross-module hooks), `utils/` (cross-module utilities), and `types/` (ambient type declarations).

The `android/` and `ios/` folders are generated and ignored by Git. Make native changes through `app.json` and Expo config plugins.

Imports use the `@/` alias, which points to `src/`.

## Routing

The application uses Expo Router. Route groups organize flows without adding the group name to URLs.

```text
src/app/
├── _layout.tsx       # Root providers and root stack
├── login.tsx         # Login screen (placeholder)
├── +not-found.tsx    # Fallback for unknown routes
└── (app)/
    ├── _layout.tsx   # Guard for authenticated screens
    └── index.tsx     # Home screen (example)
```

`src/app/(app)/_layout.tsx` redirects to the login screen when the user is not authorized. The `isAuthorized` flag is hardcoded to `true`; replace it with real authentication state.

Define route paths in the `SCREENS` constant in `src/modules/app/constants.ts` and reference them from there instead of writing strings.

### Root Layout

`src/app/_layout.tsx` mounts the Redux `Provider` and the `PaperProvider`, which receives the light or dark theme based on the theme mode in the store. The theme mode is saved to AsyncStorage and restored on startup. Add app-wide providers and global overlays here.

## State Management

The app uses Redux Toolkit with RTK Query.

- `src/modules/app/store.ts` configures the store and exports `useAppDispatch` and `useAppSelector`.
- `src/modules/app/services/api.ts` defines `baseApi`, with the base URL from `EXPO_PUBLIC_API_URL`. Add authentication headers, token refresh, and global error handling here.
- Feature modules add their endpoints with `baseApi.injectEndpoints`.
- Read state through selectors, and keep slices and selectors in the module that owns the state.

## Module Structure

Feature modules live in `src/modules`:

- `app` holds the store, the base API, global state, and app constants.
- `todo` is an example of the API layer. Remove it or replace it with a real feature.

Modules follow this shape. Create only the files and folders that the feature needs:

```text
module/
├── components/                 # Screens, hooks, styles, and local UI
├── hooks/                      # Reusable module hooks
├── models/                     # Domain interfaces, enums, and constants
├── services/                   # API layer
│   ├── api.ts                  # RTK Query endpoint definitions
│   ├── api.requests.dto.ts     # Request DTOs
│   ├── api.responses.dto.ts    # Response DTOs
│   ├── api.requests.mapper.ts  # Domain -> request DTO
│   └── api.responses.mapper.ts # Response DTO -> domain
├── utils/                      # Pure helpers
├── selectors.ts
├── slice.ts
└── actions.ts
```

## Data Flow

```text
Screen/component
    -> generated RTK Query hook
    -> request mapper and request DTO
    -> backend API
    -> response DTO and response mapper
    -> domain model in RTK Query cache
    -> hook result
    -> UI render
```

DTOs keep backend contracts separate from domain models. If an API payload has backend naming, nullable fields, or a transport-only shape, keep that shape in DTO files and map it explicitly before it reaches UI or domain logic.

## Theme

Theme tokens live in `src/theme` and are consumed through React Native Paper. The `AppTheme` type extends the Material Design 3 theme with a `link` color and spacing tokens. Prefer theme colors, spacing, and typography over hardcoded values.

## Code Quality

The pre-commit hook runs:

1. `yarn format`
2. `yarn lint`
3. `yarn typecheck`

Pull request CI runs lint, the Prettier check, and the TypeScript check. Jest is configured with the `jest-expo` preset but is not part of CI; add it once the project has tests.

## Project Rules

- Use TypeScript strict mode and avoid `any`.
- Do not add `useMemo`, `useCallback`, or `React.memo` by default; React Compiler is enabled.
- Prefer feature-local code over broad shared abstractions until reuse is clear.
- Do not store tokens or other secrets in AsyncStorage; use secure storage such as `expo-secure-store`.
