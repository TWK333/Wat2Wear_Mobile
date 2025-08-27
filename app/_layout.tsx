import Constants from "expo-constants";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import {
  configureReanimatedLogger,
  ReanimatedLogLevel,
} from "react-native-reanimated";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Provider as ReduxProvider } from "react-redux";
import Colors from "../constants/Colors";
import AuthProvider from "../providers/AuthProvider";
import PermissionProvider from "../providers/PermissionProvider";
import { store } from "../redux";
import { OneSignal } from "react-native-onesignal";
import * as Linking from "expo-linking";
import { navigation } from "../util/navigation";
import { ToastProvider } from "../providers/ToastProvider";

const RootLayout = () => {
  const [loaded] = useFonts({
    "Poppins-Black": require("../assets/fonts/Poppins-Black.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-ExtraBold": require("../assets/fonts/Poppins-ExtraBold.ttf"),
    "Poppins-ExtraLight": require("../assets/fonts/Poppins-ExtraLight.ttf"),
    "Poppins-Light": require("../assets/fonts/Poppins-Light.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Thin": require("../assets/fonts/Poppins-Thin.ttf"),
  });

  const ONESIGNAL_APP_ID = Constants.expoConfig?.extra?.oneSignalAppId;

  // DeepLinking Handling
  useEffect(() => {
    const handleDeepLinking = (url: string) => {
      const { path, queryParams } = Linking.parse(url);
      if (path === "ResetPassword" && queryParams?.token) {
        navigation.auth.resetPassword(queryParams.token as string);
      }
    };

    const subscription = Linking.addEventListener("url", (event) => {
      handleDeepLinking(event.url);
    });

    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLinking(url);
      }
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  useEffect(() => {
    const initOneSignal = async () => {
      try {
        // Set app ID
        OneSignal.initialize(ONESIGNAL_APP_ID);

        // Request permission - using the new API
        await OneSignal.Notifications.requestPermission(false);
      } catch (error) {
        console.log("Failed to initialize OneSignal:", error);
      }
    };

    initOneSignal();
  }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  configureReanimatedLogger({
    level: ReanimatedLogLevel.error, // show only errors
    strict: false, // disable strict warnings
  });

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={["top", "left", "right"]} style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.background}
        />
        <ReduxProvider store={store}>
          <PermissionProvider>
            <ToastProvider>
              <AuthProvider>
                <Slot />
              </AuthProvider>
            </ToastProvider>
          </PermissionProvider>
        </ReduxProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
};

export default RootLayout;
