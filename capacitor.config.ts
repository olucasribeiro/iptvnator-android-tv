import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lucas.iptvnator',
  appName: 'IPTVnator',
  webDir: 'dist/apps/web',
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
  }
};

export default config;
