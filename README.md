# Article Publisher Mobile App

A React Native mobile application for managing and publishing articles to multiple platforms (Medium, Dev.to, Hashnode, LinkedIn, WordPress, Blogger, Tumblr, etc.).

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Emulator
- Expo Go app on your physical device (optional)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure the API endpoint:**
   - Copy `.env.example` to `.env`
   - Update `API_BASE_URL` with your backend URL:
     - Android Emulator: `http://10.0.2.2:5000/api`
     - iOS Simulator: `http://localhost:5000/api`
     - Physical Device: `http://YOUR_COMPUTER_IP:5000/api`

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on a platform:**
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
src/
├── components/        # Reusable UI components
├── screens/          # Screen components
├── navigation/       # Navigation configuration
├── services/         # API services
├── context/          # React Context (state management)
├── utils/            # Utility functions
├── types/            # TypeScript types
└── config/           # App configuration
```

## Features

- 📝 Create and manage articles
- 🚀 Publish to multiple platforms
- 🔐 Secure authentication
- 📱 Cross-platform (iOS & Android)
- 💾 Offline draft support
- 📊 Publishing history

## Tech Stack

- **React Native** with Expo
- **React Navigation** for routing
- **React Native Paper** for UI components
- **Axios** for API calls
- **AsyncStorage** for local storage
- **SecureStore** for sensitive data

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web browser

## Backend Connection

Make sure your ArticlePublisher_BE is running before using the app. The default endpoint is configured in the `.env` file.

## Contributing

1. Create a feature branch
2. Make your changes
3. Test on both iOS and Android
4. Submit a pull request
