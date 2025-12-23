import { ConfigContext, ExpoConfig } from "@expo/config";

export default ({ config }: ConfigContext): ExpoConfig => {
  return {
    ...config,
    name: "wat2wear",
    slug: "wat2wear",
    usesCleartextTraffic: true,
    android: {
      ...config.android,
      package: "com.tang0921.wat2wear",
      // @ts-ignore: explicit property needed for build, ignoring TS warning
      usesCleartextTraffic: true,
      permissions: [
        "INTERNET",
        "CAMERA",
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE",
      ],
    },
    extra: {
      ...config.extra,
      apiUrl: "http://158.178.227.164:3000",
      googleClientId:
        "366034313468-0t5pm45t7il28hkar0t3kmac9r7b57lt.apps.googleusercontent.com",
      googleWebClientId:
        "366034313468-gsh42eboch83tp59h1j0vpfl4uup10sk.apps.googleusercontent.com",
      facebookAppId: "1072579601021975",
      oneSignalAppId: "b3530134-6d91-4269-b213-d45ab2889d30",
    },
  };
};
