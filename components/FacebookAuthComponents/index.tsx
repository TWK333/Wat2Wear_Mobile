import { TouchableOpacity } from "react-native";
import { apiService } from "../../services/APIService";
import { API } from "../../config/API";
import { useEffect } from "react";
import Constants from "expo-constants";
import IconFacebookButton from "../../assets/icons/IconFaceBookButton";
import { LoginManager, AccessToken, Settings } from "react-native-fbsdk-next";
import { useAuth } from "../../providers/AuthProvider";
import { useToast } from "../../providers/ToastProvider";

const FacebookAuthComponents = () => {
  // Provider
  const { login } = useAuth();
  const { handleErrorResponse } = useToast();

  const facebookAppId = Constants?.expoConfig?.extra?.facebookAppId;

  useEffect(() => {
    if (facebookAppId) return;

    Settings.setAppID(facebookAppId);
  }, [facebookAppId]);

  const signIn = async () => {
    try {
      const result = await LoginManager.logInWithPermissions([
        "public_profile",
        "email",
      ])
        .then((response) => {
          return response;
        })
        .catch((error) => {
          handleErrorResponse(error);
        });

      if (result?.isCancelled) {
        handleErrorResponse("Facebook login cancelled by user");
        return;
      }

      // Get access token
      const accessTokenData = await AccessToken.getCurrentAccessToken();

      apiService
        .post(API.auth.facebookLogin, {
          facebookToken: accessTokenData?.accessToken,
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
      <IconFacebookButton />
    </TouchableOpacity>
  );
};

export default FacebookAuthComponents;
