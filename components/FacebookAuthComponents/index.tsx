import { TouchableOpacity } from "react-native";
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
import IconFacebookButton from "../../assets/icons/IconFaceBookButton";
import { LoginManager, AccessToken, Settings } from "react-native-fbsdk-next";
import { navigation } from "../../util/navigation";

const FacebookAuthComponents = () => {
  const dispatch = useDispatch();
  const facebookAppId = Constants?.expoConfig?.extra?.facebookAppId;

  useEffect(() => {
    Settings.setAppID(facebookAppId);
  }, [facebookAppId]);

  const singIn = async () => {
    try {
      const result = await LoginManager.logInWithPermissions([
        "public_profile",
        "email",
      ]);

      if (result.isCancelled) {
        console.log("Facebook login cancelled by user");
        return;
      }

      // Get access token
      const accessTokenData = await AccessToken.getCurrentAccessToken();

      apiService
        .post(API.auth.facebookLogin, {
          facebookToken: accessTokenData,
        })
        .then(async (response) => {
          console.log("testing");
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
    }
  };

  return (
    <TouchableOpacity onPress={singIn}>
      <IconFacebookButton />
    </TouchableOpacity>
  );
};

export default FacebookAuthComponents;
