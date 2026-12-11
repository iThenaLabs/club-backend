import type { ExpoConfig } from 'expo/config';

// The API address is injected per build (see eas.json's build profiles) via
// EXPO_PUBLIC_API_URL — one build serves one club, because the backend
// (django-tenants) picks the club from the request's Host header.
const config: ExpoConfig = {
  name: 'LPC Owner',
  slug: 'lpc-owner',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.lpc.owner',
    // Apple Development team used to sign local device builds (appleveil@gmail.com).
    appleTeamId: '9MLFNBAVKL',
  },
  android: {
    package: 'com.lpc.owner',
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-secure-store',
    '@react-native-community/datetimepicker',
    // iOS 27 (Xcode 27 SDK) kills apps that don't use the UIKit scene lifecycle at launch.
    // Expo SDK 58+ does this by default, so this can be removed after upgrading.
    ['expo-build-properties', { ios: { enableSceneSupport: true } }],
  ],
};

export default config;
