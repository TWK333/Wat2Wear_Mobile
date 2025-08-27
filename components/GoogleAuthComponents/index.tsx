import { TouchableOpacity } from "react-native";
import IconGoogleButton from "../../assets/icons/IconGoogleButton";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { apiService } from "../../services/APIService";
import { API } from "../../config/API";
import { useEffect } from "react";
import Constants from "expo-constants";
import { useAuth } from "../../providers/AuthProvider";
import { useToast } from "../../providers/ToastProvider";

const GoogleAuthComponents = () => {
  // Provider
  const { login } = useAuth();
  const { handleErrorResponse } = useToast();

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: Constants?.expoConfig?.extra?.googleWebClientId, // Required for Android and server-side validation
      forceCodeForRefreshToken: true, // Force user to select account on each sign-in
    });
  }, []);

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const { idToken } = await GoogleSignin.getTokens();

      apiService
        .post(API.auth.googleLogin, {
          googleIdToken: idToken,
        })
        .then(async (response) => {
          if (response.status === 201) {
            login(
              response.data.data.accessToken,
              response.data.data.refreshToken,
              response.data.data.user
            );
          }
        });
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <TouchableOpacity onPress={signIn}>
      <IconGoogleButton />
    </TouchableOpacity>
  );
};

export default GoogleAuthComponents;
