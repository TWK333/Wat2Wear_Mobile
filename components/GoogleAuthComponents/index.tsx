import { TouchableOpacity } from "react-native";
import IconGoogleButton from "../../assets/icons/IconGoogleButton";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { apiService } from "../../services/APIService";
import { API } from "../../config/API";
import handleErrorResponse from "../../util/handleErrorResponse";
import { useEffect } from "react";
import Constants from "expo-constants";
import { setSecureData } from "../../services/SecureStorageService";
import { SecureStorageKey } from "../../config/SecureStorageKey";
import { setUsers } from "../../redux/users";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import { navigation } from "../../util/navigation";

const GoogleAuthComponents = () => {
  const dispatch = useDispatch();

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
            await setSecureData(
              SecureStorageKey.ACCESS_TOKEN,
              response.data.data.accessToken
            );
            await setSecureData(
              SecureStorageKey.REFRESH_TOKEN,
              response.data.data.refreshToken
            );
            dispatch(setUsers(response.data.data.user));

            navigation.app.tabs();
          }
        });
    } catch (error) {
      handleErrorResponse(error);
      // Toast
    }
  };

  return (
    <TouchableOpacity onPress={signIn}>
      <IconGoogleButton />
    </TouchableOpacity>
  );
};

export default GoogleAuthComponents;
