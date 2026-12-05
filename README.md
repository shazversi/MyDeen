# MyDeen 🌙

**Your faith. Your journey.**

MyDeen is an independent Islamic mobile application designed to make Islamic resources accessible through a modern, intuitive, and inclusive platform for both Sunni and Shia Muslims.

This application is a personal passion project currently under active development.

## Features

### Currently Implemented

- **Quran Reader:** Access all 114 Surahs.
- **Arabic and English:** Toggle between Arabic text and English translations.
- **Quran Search:** Search for Surahs by name or number.
- **Prayer Times:** Automatically retrieve prayer times based on the user's location.
- **Calculation Methods:** Switch between Sunni (ISNA) and Shia (Jafari) prayer calculation methods.
- **Live Prayer Countdown:** View the time remaining until the next prayer.
- **Hijri Calendar Date:** Display the current Islamic date.
- **Dynamic Home Screen:** View upcoming prayers and access Islamic resources.

### Upcoming Features

- Sunni and Shia Hadith collections
- Salah and Wudu guides
- Duas and supplications
- Nasheeds, Nohas, and Latmiyas
- Islamic frequently asked questions
- Manual location selection
- Saved user preferences
- Prayer notifications

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development framework |
| TypeScript | Type-safe programming |
| Expo Router | Navigation |
| React Context API | Shared state management |
| Expo Location | Location detection |
| UmmahAPI | Quran content |
| Aladhan API | Prayer times and Hijri dates |

## Getting Started

Follow the instructions below to run MyDeen locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS version compatible with the project's Expo SDK)
- npm
- Git
- Visual Studio Code or another code editor
- Expo Go on your mobile device, or an iOS/Android simulator

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MyDeen
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npx expo start
```

### 4. Run the Application

Choose one of the following options.

**Physical Device**

- Download Expo Go from the App Store or Google Play Store.
- Connect your computer and mobile device to the same Wi-Fi network.
- Scan the QR code displayed in the terminal.
- Allow location access when prompted.

Your version of Expo Go must support the project's Expo SDK.

**iOS Simulator (macOS Only)**

- Install Xcode and an iOS simulator.
- Start the Expo development server.
- Press `i` in the terminal to launch the application.

**Android Emulator**

- Install Android Studio.
- Create and launch an Android Virtual Device.
- Start the Expo development server.
- Press `a` in the terminal.

## Location Setup for iOS Simulator

MyDeen uses location services to calculate prayer times dynamically. The application does not use hardcoded coordinates.

If prayer times fail to load on the iOS simulator:

1. Open the simulator.
2. Select **Features → Location** from the macOS menu bar.
3. Select **Apple** or configure a custom simulated location.
4. Reload the application.
5. Allow location permissions when prompted.

Prayer times will update according to the location provided by the simulator.

## Project Structure

```text
MyDeen/
├── assets/
│   └── images/
├── src/
│   ├── app/
│   │   ├── tabs/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   └── explore.tsx
│   │   ├── _layout.tsx
│   │   ├── quran.tsx
│   │   ├── reader.tsx
│   │   └── prayer-times.tsx
│   ├── components/
│   └── context/
│       └── PrayerContext.tsx
├── package.json
└── README.md
```

## External APIs

MyDeen retrieves content and prayer schedules using the following APIs:

- [UmmahAPI](https://ummahapi.com/) — Quran content and translations.
- [Aladhan API](https://aladhan.com/prayer-times-api) — Location-based prayer times and Hijri dates.

An active internet connection is required to retrieve this information.

## Screenshots

Application screenshots will be added as development progresses.

## Development Roadmap

- [x] Home screen and navigation
- [x] Quran integration
- [x] Arabic and English translation toggle
- [x] Automatic location detection
- [x] Sunni and Shia prayer calculation options
- [x] Live prayer countdown
- [ ] Saved calculation preferences
- [ ] Manual location selection
- [ ] Hadith collections
- [ ] Salah and Wudu guides
- [ ] Islamic audio library
- [ ] Prayer notifications
- [ ] Comprehensive device testing

## Disclaimer

MyDeen is an independent personal project and is not affiliated with any existing application or religious organization.

Prayer times may vary depending on geographical location, calculation methods, and local mosque practices. Users are encouraged to consult their local mosque or religious authority when necessary.

The application is currently under development and is not officially available on the App Store or Google Play Store.

---

**MyDeen — Your faith. Your journey.**
