# Setup Guide

This guide covers local setup for the React Native Expo boilerplate.

## Prerequisites

| Tool           | Version               | Notes                                        |
| -------------- | --------------------- | -------------------------------------------- |
| Node.js        | 24.x (`.nvmrc`)       | Required by `engines` in `package.json`      |
| Yarn           | 1.22.22 Classic       | Locked by `packageManager` in `package.json` |
| CocoaPods      | Tested with 1.16.2    | Required for iOS native builds               |
| Xcode          | Latest stable         | Required for iOS on macOS                    |
| Android Studio | Latest stable         | Required for Android                         |
| Java           | 17                    | Required for Android native builds           |

### iOS Development

- Install Xcode and Xcode Command Line Tools: `xcode-select --install`.
- Install CocoaPods, for example with `brew install cocoapods`.
- The `ios/` directory is generated and ignored by Git. `yarn ios` creates it and installs the pods.

### Android Development

- Install Android Studio, Android SDK, and an emulator or connect a physical device.
- Configure Android environment variables such as `ANDROID_HOME`.
- Use Java 17 for native Android builds.
- The `android/` directory is generated and ignored by Git. `yarn android` creates it.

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

`yarn install` also runs `husky` (through the `prepare` script), which installs the pre-commit hook from `.husky/pre-commit`. The hook runs `yarn prettier`, `yarn lint`, and `yarn tsc` before every commit.

## Environment Variables

Edit `.env` with local values.

| Variable              | Description                                     |
| --------------------- | ----------------------------------------------- |
| `EXPO_PUBLIC_API_URL` | API base URL, read in `src/constants/config.ts` |

Variables with the `EXPO_PUBLIC_` prefix are embedded in the app bundle, so never store secrets in them.

## Running The Application

Start the Expo development server:

```bash
yarn start
```

The Expo menu can launch iOS (`i`), Android (`a`), web (`w`), or a compatible client through the QR code.

Native and web commands:

```bash
yarn ios
yarn android
yarn web
```

## Development Commands

```bash
yarn lint
yarn lint --fix
yarn prettier
yarn prettier:check
yarn tsc --noEmit
yarn test
yarn test --watchAll=false
yarn test --coverage
```

`yarn prettier` rewrites files in place. The repository has no tests yet, so `yarn test` reports that no tests were found.

## Troubleshooting

### Cannot Find Module

Run `yarn install` and restart Metro with `yarn start --clear`.

### Environment Variable Is Undefined

1. Confirm the variable exists in `.env`.
2. Confirm public runtime variables use the `EXPO_PUBLIC_` prefix.
3. Restart Metro with `yarn start --clear`.

### iOS Build Fails

Regenerate the native project. This discards any manual changes in `ios/`.

```bash
npx expo prebuild --platform ios --clean
yarn ios
```

### Android Build Fails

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
