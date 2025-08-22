import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar } from "react-native";
import "react-native-reanimated";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Provider as ReduxProvider } from "react-redux";
import Colors from "../constants/Colors";
import { store } from "../redux";
import * as Linking from "expo-linking";
import PermissionProvider from "../providers/PermissionProvider";
import AuthProvider from "../providers/AuthProvider";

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

  // // DeepLinking Handling
  // useEffect(() => {
  //   const handleDeepLinking = (url: string) => {
  //     console.log("Testing");
  //     const { path, queryParams } = Linking.parse(url);
  //     console.log(path);
  //     if (path === "(auth)/reset-password" && queryParams?.token) {
  //       router.replace({
  //         pathname: "/(auth)/ResetPassword",
  //         params: { token: queryParams.token },
  //       });
  //     }
  //   };

  //   const subscription = Linking.addEventListener("url", (event) => {
  //     handleDeepLinking(event.url);
  //   });

  //   Linking.getInitialURL().then((url) => {
  //     if (url) {
  //       handleDeepLinking(url);
  //     }
  //   });

  //   return () => {
  //     subscription?.remove();
  //   };
  // }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={["top", "left", "right"]} style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.background}
        />
        <ReduxProvider store={store}>
          <PermissionProvider>
            <AuthProvider>
              <Slot />
            </AuthProvider>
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
