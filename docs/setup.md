# Setup Guide

This guide covers local setup for the React Native Expo boilerplate.

## Prerequisites

The project runs with Expo. Daily development needs only:

| Tool    | Version         | Notes                                        |
| ------- | --------------- | -------------------------------------------- |
| Node.js | 24.x (`.nvmrc`) | Required by `engines` in `package.json`      |
| Yarn    | 1.22.22 Classic | Locked by `packageManager` in `package.json` |

To run the app, use an iOS simulator (Xcode, macOS only), an Android emulator (Android Studio), a physical device with Expo Go, or a web browser.

## Installation

```bash
git clone <repository-url>
cd react-native-expo-boilerplate
nvm install
corepack enable
yarn install
cp .default.env .env
```

`corepack enable` provides the Yarn version from `packageManager`. If you have a global Yarn 2 or newer and do not use Corepack, run `bash ./scripts/setup-yarn.sh` before `yarn install`.

`yarn install` also runs `husky` (through the `prepare` script), which installs the pre-commit hook from `.husky/pre-commit`. The hook runs `yarn format`, `yarn lint`, and `yarn typecheck` before every commit.

## Environment Variables

Edit `.env` with local values.

| Variable              | Description                                     |
| --------------------- | ----------------------------------------------- |
| `EXPO_PUBLIC_API_URL` | API base URL, read in `src/constants/config.ts` |

Variables with the `EXPO_PUBLIC_` prefix are embedded in the app bundle, so never store secrets in them.

## Running The Application

Start the Expo development server:

```bash
npx expo start
```

In the Expo menu press `i` for the iOS simulator, `a` for the Android emulator, or `w` for web. On a physical device, scan the QR code with Expo Go.

The project uses Expo SDK 58. Expo CLI installs a matching Expo Go on simulators and emulators. Expo Go from the app stores supports only recent SDK versions, so keep the SDK up to date with `npx expo install expo@latest --fix`.

Xcode 27 replaces the Simulator app with Device Hub. Expo SDK 54 cannot find it, so do not downgrade the SDK when using Xcode 27.

## Native Builds (Optional)

Native builds are needed only when the project uses native code that Expo Go does not include, or to verify a release-like build.

| Tool           | Version            | Needed for |
| -------------- | ------------------ | ---------- |
| Xcode          | Latest stable      | iOS        |
| CocoaPods      | Tested with 1.16.2 | iOS        |
| Android Studio | Latest stable      | Android    |
| Java           | 17                 | Android    |

```bash
yarn ios
yarn android
```

These commands generate the `ios/` and `android/` directories, which Git ignores. Install CocoaPods with, for example, `brew install cocoapods`. For Android, configure `ANDROID_HOME`.

## Development Commands

```bash
yarn lint
yarn lint --fix
yarn format
yarn format:check
yarn typecheck
yarn test
yarn test --watchAll=false
yarn test --coverage
```

`yarn format` rewrites files in place. The repository has no tests yet, so `yarn test` reports that no tests were found.

## Troubleshooting

### Cannot Find Module

Run `yarn install` and restart Metro with `npx expo start --clear`.

### Environment Variable Is Undefined

1. Confirm the variable exists in `.env`.
2. Confirm public runtime variables use the `EXPO_PUBLIC_` prefix.
3. Restart Metro with `npx expo start --clear`.

### iOS Native Build Fails

Regenerate the native project. This discards any manual changes in `ios/`.

```bash
npx expo prebuild --platform ios --clean
yarn ios
```

### Android Native Build Fails

Regenerate the native project. This discards any manual changes in `android/`.

```bash
npx expo prebuild --platform android --clean
yarn android
```

### Yarn Version Issues

```bash
corepack enable
```

Without Corepack, use `bash ./scripts/setup-yarn.sh`.
