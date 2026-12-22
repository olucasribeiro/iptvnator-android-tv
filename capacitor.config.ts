import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lucas.iptvnator',
  appName: 'IPTVnator',
  webDir: 'dist/apps/remote-control-web/browser',
  capacitorHttp: { enabled: true }
};

export default config;
