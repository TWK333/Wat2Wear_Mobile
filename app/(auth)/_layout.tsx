import { Stack } from "expo-router";
import "react-native-reanimated";
import SplashScreen from "../splash";
import { useAuth } from "../../providers/AuthProvider";

const AuthLayout = () => {
  // Provider
  const { isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Login" }} />
      <Stack.Screen name="Register" />
      <Stack.Screen name="ForgotPassword" />
      <Stack.Screen name="ResetPassword" />
    </Stack>
  );
};

export default AuthLayout;
