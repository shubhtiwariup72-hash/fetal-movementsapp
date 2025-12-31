# Daily Fetal Movement Tracker

## React Native Developer Intern – Assignment

This project is a solution for the React Native Developer Intern assignment. It is a Daily Fetal Movement Tracker app built with React Native, following the provided Figma design and requirements. The app works fully offline, with no backend.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Screens](#screens)
- [How to Run](#how-to-run)
- [Libraries Used](#libraries-used)
- [Data Structure](#data-structure)
- [Assumptions](#assumptions)
- [Submission](#submission)

---

## Project Overview

This app allows users to track daily fetal movements. It features:

- Home Screen: Displays a list of all previously saved fetal movement tracking sessions (date, time taken for 10 kicks in minutes).
- Counter Screen: Lets users start a timer, save a session, or go back without saving.
- Information Sheet: Tapping the "i" icon opens a modal with instructions (content matches Figma).
  All data is stored locally and persists across app restarts.

## Screens

### 1. Home Screen

- Shows a list of past records (date, time taken for 10 kicks).
- Records are loaded from local storage and persist after app restarts.
- Article/bookmark section is static.

### 2. Counter Screen

- Timer starts at 00:00.
- User can save the session or go back without saving.
- Saved sessions appear on the Home Screen.

### 3. Information Button

- Tapping the "i" icon opens a bottom sheet/modal.
- Modal contains bullet points explaining how to track fetal movements (matches Figma text).

## How to Run

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS)

### Installation & Running

1. **Clone the repository:**
   ```sh
   git clone <repo-url>
   cd ONIAssignment
   ```
2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```
3. **Start Metro bundler:**
   ```sh
   npm start
   # or
   yarn start
   ```
4. **Run the app:**
   - **Android:**
     ```sh
     npm run android
     # or
     yarn android
     ```
   - **iOS:**
     ```sh
     npm run ios
     # or
     yarn ios
     ```

## Libraries Used

### Main Dependencies

- **react**: JavaScript library for building user interfaces
- **react-native**: Framework for building native apps using React
- **@react-navigation/native**: Routing and navigation for React Native apps
- **@react-navigation/native-stack**: Native stack navigator for React Navigation
- **@react-native-async-storage/async-storage**: Persistent local storage
- **react-native-linear-gradient**: Linear gradient backgrounds
- **react-native-root-toast**: Toast notifications
- **react-native-safe-area-context**: Safe area handling
- **react-native-screens**: Native navigation primitives
- **react-native-toast-message**: Customizable toast messages

### Dev Dependencies

- **@babel/core, @babel/preset-env, @babel/runtime**: Babel compiler and presets
- **@react-native-community/cli, cli-platform-android, cli-platform-ios**: React Native CLI tools
- **@react-native/babel-preset, eslint-config, metro-config, typescript-config**: React Native presets and configs
- **@types/jest, @types/react, @types/react-test-renderer**: TypeScript type definitions
- **eslint**: Linting utility
- **jest**: JavaScript testing framework
- **prettier**: Code formatter
- **react-test-renderer**: React test renderer
- **typescript**: TypeScript language support

## Data Structure

Each fetal movement session is stored as an object in local storage. Example structure:

```ts
{
  id: string,           // Unique identifier
  date: string,         // Date of session (ISO format)
  timeTaken: number,    // Time taken for 10 kicks (in minutes)
}
```

All records are saved as an array of these objects. Data is serialized to JSON and stored using AsyncStorage.

## Assumptions

- The article/bookmark section on the Home Screen is static and not interactive.
- All local data is stored using AsyncStorage and persists after app restarts.
- Sessions are sorted by date/time (most recent first).
- The information modal content matches the Figma file exactly.
- No backend or remote data is used; everything works offline.

## Submission

Please provide:

1. GitHub repository link
2. This README file with run instructions
3. Screen recording of the app
4. APK file for Android

---

## Note on AI Tools

AI tools were used for structuring, debugging, and documentation, but all code is original, understandable, and maintainable as per assignment guidelines.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License.
