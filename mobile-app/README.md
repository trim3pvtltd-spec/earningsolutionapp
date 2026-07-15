# Earning with Solution — Mobile App (Android + iOS)

React Native (Expo) app sharing the exact same design system as the
website/admin panel (`src/theme/tokens.ts` mirrors `website/tailwind.config.js`).

## What's included

- `App.tsx` — navigation setup, Poppins font loading
- `src/screens/LoginScreen.tsx` — premium OTP login UI (flow documented inline)
- `src/screens/DashboardScreen.tsx` — Home Dashboard (wallet summary, leaderboard)
- `src/components/GlassCard.tsx`, `GoldButton.tsx` — reusable design-system components
- `src/theme/tokens.ts` — colors, gradients, fonts (single source of truth)
- `src/services/api.ts` — Axios client wired to the backend, reads JWT from AsyncStorage

## Setup

```bash
npm install -g expo-cli   # if not already installed
cd mobile-app
npm install
cp .env.example .env
npx expo start
```

Scan the QR code with Expo Go (Android/iOS) to preview instantly, or run:

```bash
npx expo run:android   # requires Android Studio
npx expo run:ios       # requires Xcode (Mac only)
```

## Firebase OTP + Push setup

1. Create a Firebase project (or reuse the backend's) → add Android & iOS apps
2. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
3. Place them in the project root
4. `npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/messaging` (already in package.json)
5. Follow https://rnfirebase.io/ for the native config step (requires EAS Build or bare workflow — Expo Go does not support native Firebase modules)

## Building for production

This project is built with Expo. To generate an installable APK/IPA:

```bash
npm install -g eas-cli
eas login
eas build --platform android
eas build --platform ios
```

This requires an Expo account (free) and, for iOS, an active Apple Developer
Program membership ($99/year) to submit to the App Store.

## What's NOT included here

This ZIP includes the core screens (Login, Dashboard) to establish the full
design system and project structure end-to-end. The remaining screens
(Wallet, Products, Lead form, Withdrawal, BC Application, Support, Training,
Notifications, Settings) follow the exact same pattern — build them the same
way using `GlassCard` / `GoldButton` / `tokens.ts`, calling the corresponding
backend endpoints documented in `/backend/README.md`.
