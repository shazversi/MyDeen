# MyDeen 🌙

**Your faith. Your journey.**

Designed and developed by **Shazmin Versi**

## About MyDeen

MyDeen is an independent Islamic mobile application designed to make Islamic resources accessible through a modern, intuitive, and inclusive platform for both Sunni and Shia Muslims.

As a Software Development student, I created MyDeen as a personal passion project that combines my interest in technology with my desire to make Islamic resources more accessible.

Rather than requiring users to identify with a specific sect, MyDeen aims to provide customizable resources that allow individuals to explore their faith according to their personal preferences.

This project is currently under active development.

## Features

### Currently Implemented

- **Quran Reader:** Access all 114 Surahs.
- **Arabic and English:** Toggle between Arabic text and English translations.
- **Quran Search:** Search for Surahs by name or number.
- **Automatic Location Detection:** Retrieve the user's location dynamically.
- **Prayer Times:** Display daily prayer times based on geographical location.
- **Calculation Methods:** Switch between Sunni (ISNA) and Shia (Jafari) calculation methods.
- **Live Prayer Countdown:** View a real-time countdown until the next prayer.
- **Hijri Date:** Display the current Islamic date.
- **Dynamic Home Screen:** View the upcoming prayer, countdown, and location.
- **Shared State Management:** Synchronize prayer information across application screens.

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
| Expo | Mobile development framework |
| TypeScript | Type-safe programming |
| Expo Router | File-based navigation |
| React Context API | Shared state management |
| Expo Location | Automatic location detection |
| UmmahAPI | Quran content and translations |
| Aladhan API | Prayer times and Hijri dates |

## Getting Started

Follow the instructions below to clone and run MyDeen locally.

### Prerequisites

Before running the application, ensure you have the following installed:

- Node.js (LTS version compatible with the project's Expo SDK)
- npm
- Git
- Visual Studio Code or another code editor
- Expo Go or an iOS/Android simulator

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

Choose one of the following methods to launch MyDeen.

#### Physical Device

1. Download Expo Go from the App Store or Google Play Store.
2. Connect your computer and mobile device to the same Wi-Fi network.
3. Scan the QR code displayed in your terminal.
4. Allow location access when prompted.

Ensure your version of Expo Go supports the project's Expo SDK.

#### iOS Simulator (macOS Only)

1. Install Xcode.
2. Install and configure an iOS simulator.
3. Start the Expo development server.
4. Press `i` in the terminal to launch the application.

#### Android Emulator

1. Install Android Studio.
2. Create and launch an Android Virtual Device.
3. Start the Expo development server.
4. Press `a` in the terminal to launch the application.

## Location Configuration

MyDeen uses Expo Location to dynamically retrieve geographical coordinates and calculate prayer times. No geographical coordinates are hardcoded into the application.

### iOS Simulator Location Setup

If prayer times fail to load while using the iOS simulator:

1. Open the iOS simulator.
2. Navigate to **Features → Location** in the macOS menu bar.
3. Select **Apple** or enter a custom simulated location.
4. Reload the application.
5. Allow location access when prompted.

The application will automatically retrieve prayer times based on the simulated location.

An active internet connection is required to retrieve Quran content and prayer times.

## Project Structure

```text
MyDeen/
├── assets/
│   └── images/
│       └── MyDeen.png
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
├── package-lock.json
└── README.md
```

## External APIs

MyDeen integrates external APIs to provide Islamic content and location-based prayer schedules.

- [UmmahAPI](https://ummahapi.com/) — Quran content, Arabic verses, and English translations.
- [Aladhan API](https://aladhan.com/prayer-times-api) — Prayer times, calculation methods, and Hijri dates.

## Application Screenshots

Screenshots will be added as development progresses.

## Development Roadmap

- [x] Application branding and interface
- [x] Home screen and navigation
- [x] Quran integration
- [x] Quran search functionality
- [x] Arabic and English translation toggle
- [x] Automatic location detection
- [x] Location-based prayer times
- [x] Sunni and Shia calculation options
- [x] Hijri date integration
- [x] Shared prayer state management
- [x] Live prayer countdown
- [x] Dynamic upcoming prayer display
- [ ] Upcoming prayer highlighting
- [ ] Saved calculation preferences
- [ ] Manual location selection
- [ ] Hadith collections
- [ ] Salah and Wudu guides
- [ ] Duas and supplications
- [ ] Islamic audio library
- [ ] Prayer notifications
- [ ] Comprehensive application testing

## Author

**Shazmin Versi**

B.S. in Information Technology — Software Development  
Georgia Gwinnett College

MyDeen is an independently developed personal project created to strengthen my experience in mobile application development, API integration, state management, and user interface design while building something meaningful to me.

## Disclaimer

MyDeen is an independent personal project and is not affiliated with any existing application or religious organization.

Prayer times may vary depending on geographical location, calculation methods, and local mosque practices. Users are encouraged to consult their local mosque or religious authority when necessary.

This application is currently under active development and is not officially available on the App Store or Google Play Store. Testing has primarily been conducted using the iOS simulator.

---

**MyDeen — Your faith. Your journey.**

Designed and developed by Shazmin Versi.
