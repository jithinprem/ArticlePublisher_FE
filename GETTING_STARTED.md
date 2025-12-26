# Getting Started with Article Publisher Mobile

This guide will help you set up and run the Article Publisher mobile application.

## Prerequisites Installation

### 1. Install Node.js
Download and install Node.js (v16 or higher) from [nodejs.org](https://nodejs.org)

### 2. Install Expo CLI
```bash
npm install -g expo-cli
```

### 3. Install Development Tools

**For iOS Development (Mac only):**
- Install Xcode from the App Store
- Install Xcode Command Line Tools

**For Android Development:**
- Install Android Studio
- Set up Android SDK and emulator

**For Physical Device Testing:**
- Install Expo Go app from App Store (iOS) or Google Play (Android)

## Project Setup

### 1. Navigate to the project directory
```bash
cd ArticlePublisher_FE
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Backend Connection

Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Edit `.env` and set your backend URL:

**For Android Emulator:**
```
API_BASE_URL=http://10.0.2.2:5000/api
```

**For iOS Simulator:**
```
API_BASE_URL=http://localhost:5000/api
```

**For Physical Device:**
```
API_BASE_URL=http://YOUR_COMPUTER_IP:5000/api
```

To find your computer's IP:
- Windows: `ipconfig` (look for IPv4 Address)
- Mac/Linux: `ifconfig` (look for inet address)

## Running the Application

### Start the Backend Server First
Make sure your ArticlePublisher_BE backend is running before starting the mobile app.

### Start the Mobile App

```bash
npm start
```

This will start the Expo development server and show a QR code.

### Run on Different Platforms

**Android Emulator:**
```bash
npm run android
```
Or press `a` in the terminal after running `npm start`

**iOS Simulator (Mac only):**
```bash
npm run ios
```
Or press `i` in the terminal after running `npm start`

**Physical Device:**
1. Install Expo Go app on your phone
2. Scan the QR code shown in the terminal
3. The app will open in Expo Go

## Troubleshooting

### Cannot connect to backend
- Verify the backend is running
- Check the API_BASE_URL in your `.env` file
- For physical devices, ensure your phone and computer are on the same WiFi network

### Port already in use
```bash
npm start -- --port 19001
```

### Clear cache and restart
```bash
expo start -c
```

### Dependencies issues
```bash
rm -rf node_modules
npm install
```

## Development Tips

1. **Live Reload**: The app will automatically reload when you save changes
2. **Debug Menu**: Shake your device or press Ctrl+M (Android) / Cmd+D (iOS) to open the debug menu
3. **Console Logs**: Run `expo start` and open the browser console to see logs
4. **Hot Reloading**: Enable in the debug menu for faster development

## Building for Production

### Android APK
```bash
expo build:android
```

### iOS IPA
```bash
expo build:ios
```

Note: Building for production requires an Expo account. Follow the prompts to create one.

## Next Steps

- Customize the theme in `src/config/theme.js`
- Add more features to the screens
- Configure platform integrations
- Add offline support
- Implement push notifications

## Support

For issues or questions, refer to:
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
