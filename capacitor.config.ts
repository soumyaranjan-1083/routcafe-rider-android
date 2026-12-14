import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "in.routcafe.rider",
  appName: "Rout Rider",
  webDir: "www",
  server: {
    url: "https://rider.routcafe.in",
    cleartext: false,
    allowNavigation: ["rider.routcafe.in"],
  },
  android: {
    useLegacyBridge: true,
  },
};

export default config;
