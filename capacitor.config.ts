import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.maternaldisaster.app',
  appName: 'MATERNAL DISASTER',
  webDir: 'out',
  server: {
    url: 'https://maternal-disaster-app-d62n.vercel.app',
    cleartext: true
  }
};

export default config;
