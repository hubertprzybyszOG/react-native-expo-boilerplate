# CLAUDE.md

React Native boilerplate: Expo, Expo Router, Redux Toolkit with RTK Query, React Native Paper, TypeScript.

- Setup and environment variables: [docs/setup.md](../docs/setup.md)
- Structure, routing, state and data flow: [docs/architecture.md](../docs/architecture.md)

## Commands

```bash
npx expo start         # main way to run the app
yarn typecheck
yarn lint
yarn format:check
yarn format            # rewrites files
yarn test --watchAll=false
```

Run `yarn typecheck`, `yarn lint` and `yarn format:check` after code changes.

## How To Work

- Do exactly what is requested. Do not add features, refactor, fix unrelated code or change styling unless asked.
- A question is not a request for changes: answer it.
- Never remove functionality while cleaning up code.
- Ask when the request is unclear.
- End a response with potential improvements when there are any, and wait for approval before making them.
- Write reports and explanations in prose. Use lists only when asked or when they are clearly easier to read. No emojis.

## Code Style

- Follow the Google TypeScript Style Guide. Apply YAGNI.
- Write code, comments, log messages and user-facing strings in English, unless the project defines another language.
- Prefer `interface` for object shapes. Never use `any`; use `unknown`.
- `UpperCamelCase` for types and components, `lowerCamelCase` for variables and functions, `CONSTANT_CASE` for global constants. Treat abbreviations as words (`loadHttpUrl`).
- Never use `enum`. Define a `const` object with `as const`, derive its type from it, and reference the constants instead of hardcoded strings:

  ```typescript
  export const THEME_MODE = {
    light: 'light',
    dark: 'dark',
  } as const;

  export type ThemeMode = (typeof THEME_MODE)[keyof typeof THEME_MODE];
  ```
- Use `const` by default, `let` when reassigning, never `var`.
- Prefer arrow functions assigned to `const`. One responsibility per function. Use rest parameters, never `arguments`.
- Use `===` / `!==` and optional chaining.
- Use braces for blocks (a single-line `if` may omit them). Every `switch` has a `default`, placed last.
- Prefer `for...of` or `forEach`; never `for...in` on arrays.
- No nested ternaries.
- Prefer named exports. Expo Router route files use default exports.
- Comment non-obvious code with `//`; use JSDoc for documentation.

## Components

- Function components only, with destructured props.
- Keep logic out of the view: move it to hooks and helpers. Components never access the Redux store object directly.
- React Compiler is enabled: do not use `useMemo`, `useCallback` or `React.memo`.
- Shared components have generic names and props, not tied to a domain.
- Name files `ComponentName.tsx`, `ComponentName.styles.ts`, `ComponentName.controller.ts`, export the public interface from `index.ts`, and avoid large barrel files.
- Place components and types where they originate, not where they are used. Do not build for hypothetical reuse.

## Styling

- No inline styles. Use `StyleSheet.create` inside a `createStyles(theme: AppTheme)` function.
- Get the theme with `const theme = useTheme() as AppTheme`, importing `AppTheme` from `@/theme`.
- No hardcoded colors, typography or spacing. Use `theme.colors`, `...theme.fonts.<variant>` and `theme.spacing` (`XS` 4, `S` 8, `M` 12, `L` 16, `XL` 20, `XXL` 24).

```typescript
const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      padding: theme.spacing.L,
      backgroundColor: theme.colors.surface,
    },
    title: {
      ...theme.fonts.titleMedium,
      color: theme.colors.primary,
    },
  });
```

## React Native And Expo

- Use `FlatList` or `SectionList` for more than 10 items, with `keyExtractor`, and `getItemLayout` for fixed heights.
- Use `Platform.OS` / `Platform.select`; split into `.ios.tsx` / `.android.tsx` for major differences.
- Prefer `Pressable` over `TouchableOpacity`, and Paper's `Button` / `IconButton`. No nested touchables.
- Navigate with `Link` or `useRouter()`, using typed routes.
- Read `EXPO_PUBLIC_` variables only in `src/constants/config.ts`. They are embedded in the bundle, so never put secrets in them.

## State

- Access state only through selectors, with `useAppSelector`. Export a module's selectors as one object from `selectors.ts`.
- Only reducers and selectors depend on the state shape. Consider `reselect` for computed values.
- Name actions after the state change. `setThemeMode` is fine for a single value, but do not build flows out of generic setters.
- Change state only through slice actions.

## API

- One `baseApi` in `src/modules/app/services/api.ts`; modules add endpoints with `injectEndpoints`.
- Every response with data is mapped to a model in `transformResponse`. Request bodies are mapped from models to request DTOs. DTO types never reach the UI.
- Files: `api.ts`, `api.requests.dto.ts`, `api.requests.mapper.ts`, `api.responses.dto.ts`, `api.responses.mapper.ts`.
- Names: `[Model]RequestDto`, `[Model]ResponseDto`, `to[Model]RequestDto`, `to[Model]`, `to[Model]List`.
- Cache keys and payloads must be serializable. Use `void` for endpoints without arguments.
- See `src/modules/todo` for the reference implementation.

## Errors, Security And Logging

- Prefer `async/await`. Handle every async error: `try/catch`, or `.catch()` for fire-and-forget calls.
- Use typed errors with meaningful messages, and reusable error handlers.
- Never store tokens or secrets in AsyncStorage; use `expo-secure-store`. Never commit secrets.
- Use HTTPS only. Add authentication headers and token refresh in `baseApi`.
- Validate user input.
- Do not commit `console.log`. Use `console.error` for handled failures.

## Testing

- Jest with the `jest-expo` preset.
- Every component has at least one render test.
