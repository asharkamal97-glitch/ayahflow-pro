import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'pro.quranify.app',
  appName: 'AyahFlow',
  webDir: 'out',
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1800,
      launchAutoHide: true,
      backgroundColor: '#121316',
      showSpinner: false,
      androidSplashResourceName: 'ayahflow_start',
      androidScaleType: 'FIT_CENTER',
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#121316',
    },
  },
};

export default config;
