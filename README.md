# Rout Rider Android wrapper

This repository contains only the Capacitor Android shell for the hosted Rider app. It does not contain the private Rout Cafe application source, Supabase credentials, or business data.

The installed app loads `https://rider.routcafe.in`, so website updates are served without rebuilding the APK. The native background-location and notification plugins are included here; the hosted Rider website contains the matching JavaScript bridge code.

## Build locally

Requirements: Node.js 22, Java 21, Android SDK (API 36), and Android SDK build-tools 36.0.0.

```sh
npm ci
npm run android:build
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build with GitHub Actions

Open **Actions → Build Rider APK → Run workflow**. Download the `rout-rider-apk` artifact from the completed run and install `app-debug.apk` on the Rider's Android phone.

The workflow builds a debug APK for direct testing; it is not signed for Play Store distribution.

## App identity and hosted URL

- Android application ID: `in.routcafe.rider`
- App display name: `Rout Rider`
- Hosted website: `https://rider.routcafe.in`

Keep the application ID unchanged when distributing updates so Android recognizes them as the same app.

## Background location

The Rider must grant the required location and notification permissions, including background/“Allow all the time” location access when Android offers it. Some phone manufacturers require exempting the app from battery optimization. Test background updates on the target phone before relying on them for deliveries.
