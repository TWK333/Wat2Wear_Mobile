import mime from "mime";
import { useCallback, useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import IconCamera from "../../../assets/icons/IconCamera";
import IconLogout from "../../../assets/icons/IconLogout";
import IconNotification from "../../../assets/icons/IconNotifications";
import IconRightArrow from "../../../assets/icons/IconRightArrow";
import EditProfileModal from "../../../components/EditProfileModal";
import ImagePickerModal from "../../../components/ImagePickerModal";
import LoadingOverlayComponents from "../../../components/LoadingOverlayComponents";
import ToggleSwitch from "../../../components/ToggleSwitchComponents";
import { API } from "../../../config/API";
import { AsyncStorageKey } from "../../../config/AsyncStorageKey";
import Colors from "../../../constants/Colors";
import { EditProfileModalType } from "../../../constants/Enums";
import Fonts from "../../../constants/Fonts";
import { useAuth } from "../../../providers/AuthProvider";
import { apiService } from "../../../services/APIService";
import { getData, setData } from "../../../services/AsyncStorageService";
import { PasswordType } from "../../../types/ProfileType";
import { User, UserDetails } from "../../../types/UserType";
import { RootState } from "../../../redux";
import { createSelector } from "@reduxjs/toolkit";
import { createStructuredSelector } from "reselect";
import { useDispatch, useSelector } from "react-redux";
import { setEnableNotifications } from "../../../redux/settings";
import { useToast } from "../../../providers/ToastProvider";

const profileSelector = createStructuredSelector(
  {
    notificationSetting: (state: RootState) =>
      state.settings?.enableNotifications ?? false,
  },
  createSelector
);

const ProfileScreen = () => {
  // Provider
  const { logout } = useAuth();
  const { handleErrorResponse, handleSuccessResponse } = useToast();

  // Redux
  const { notificationSetting } = useSelector(profileSelector);
  const dispatch = useDispatch();

  // State
  const [user, setUser] = useState<User>();
  const [name, setName] = useState<string>("NaN");
  const [email, setEmail] = useState<string>("");
  const [profileImageUrl, setProfileImageUrl] = useState<string>("");
  const [password, setPassword] = useState<PasswordType>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [details, setDetails] = useState<UserDetails>({
    weight: 0,
    height: 0,
    age: 0,
  });
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<EditProfileModalType>(
    EditProfileModalType.EMAIL
  );
  const [openEditModal, setOpenEditModal] = useState<boolean>(false);
  const [openImagePickerModal, setOpenImagePickerModal] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    getUserInfo();
  }, []);

  const getUserInfo = async () => {
    try {
      const user = await getData(AsyncStorageKey.USER);
      if (!user) {
        apiService
          .get(API.users.getById)
          .then((response) => {
            if (response.status === 200) {
              setUserInfo(response.data.data);
            }
          })
          .catch((error) => {
            handleErrorResponse(error);
          });
      }
      setUserInfo(user);
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  const setUserInfo = (user: User) => {
    setUser(user);
    setName(user.name);
    setEmail(user.email);
    setProfileImageUrl(user.imageUrl);
    setDetails({
      weight: user.details?.weight,
      height: user.details?.height,
      age: user.details?.age,
    });
  };

  const handleDetailsUpdate = () => {
    setIsLoading(true);

    const body = {
      name: name,
      details: {
        weight: details.weight,
        height: details.height,
        age: details.age,
      },
    };

    apiService
      .patch(API.users.update, body)
      .then(async (response) => {
        if (response.status === 200) {
          await setData(AsyncStorageKey.USER, {
            ...user,
            ...body,
          });
          handleSuccessResponse("Profile updated successfully");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleCredentialsUpdate = useCallback(
    (
      type: EditProfileModalType,
      values: { email?: string; password?: PasswordType }
    ) => {
      setIsLoading(true);

      if (type === EditProfileModalType.EMAIL) {
        const email = values.email?.trim() ?? "";

        if (!email) {
          // Show toast: "Please enter a valid email"
          return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          // Show toast: "Please enter a valid email"
          return;
        }

        apiService
          .patch(API.users.update, {
            email: email,
          })
          .then(async (response) => {
            if (response.status === 200) {
              handleSuccessResponse("Email updated successfully");
              await setData(AsyncStorageKey.USER, {
                ...user,
                email: email,
              });
              setEmail(email);

              setOpenEditModal(false);
            }
          })
          .catch((error) => {
            handleErrorResponse(error);
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else if (type === EditProfileModalType.PASSWORD) {
        const pwd = values.password!;

        if (!pwd.oldPassword || !pwd.newPassword || !pwd.confirmPassword) {
          handleErrorResponse("Please fill in all password fields");
          return;
        }

        if (
          pwd.oldPassword.length < 8 ||
          pwd.newPassword.length < 8 ||
          pwd.confirmPassword.length < 8
        ) {
          handleErrorResponse("Passwords must be at least 8 characters long");
          return;
        }

        if (pwd.newPassword !== pwd.confirmPassword) {
          handleErrorResponse("Passwords do not match");
          return;
        }

        apiService
          .patch(API.users.update, {
            oldPassword: pwd.oldPassword,
            password: pwd.newPassword,
          })
          .then((response) => {
            if (response.status === 200) {
              setPassword({
                oldPassword: "",
                newPassword: "",
                confirmPassword: "",
              });

              setOpenEditModal(false);
              handleSuccessResponse("Password updated successfully");
            }
          })
          .catch((error) => {
            handleErrorResponse(error);
          })
          .finally(() => {
            setIsLoading(false);
          });
      }
    },
    [user]
  );

  const handleToggleSettings = useCallback(
    (newValue: boolean) => {
      dispatch(setEnableNotifications(newValue)); // optimistic update
      apiService
        .patch(API.userSettings.update, { allowNotification: newValue })
        .catch((error) => {
          handleErrorResponse(error);
          dispatch(setEnableNotifications(!newValue)); // rollback
        });
    },
    [dispatch]
  );

  const handleImageSelected = useCallback(
    (imageUri: string) => {
      setIsLoading(true);

      const mimeType = mime.getType(imageUri) || "application/octet-stream";

      const formData = new FormData();
      formData.append("image", {
        uri: imageUri,
        name: imageUri.split("/").pop(), // Extract file name from URI
        type: mimeType, // Dynamic MIME type
      } as any);

      apiService
        .patch(
          API.users.update,
          formData,
          {},
          {
            "x-has-image-upload": true,
          }
        )
        .then(async (response) => {
          if (response.status === 200) {
            handleSuccessResponse("Profile image updated successfully");
            await setData(AsyncStorageKey.USER, {
              ...user,
              imageUrl: response.data.imageUrl,
              imageFileId: response.data.imageFileId,
            });
            setProfileImageUrl(response.data.imageUrl);
          }
        })
        .catch((error) => {
          handleErrorResponse(error);
        })
        .finally(() => {
          setIsLoading(false);
        });
    },
    [user]
  );

  const handleLogout = () => {
    setIsLoading(true);
    apiService
      .post(API.auth.logout, {})
      .then(async (response) => {
        if (response.status === 201) {
          logout();
          handleSuccessResponse("Logged out successfully");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  if (isLoading) {
    return <LoadingOverlayComponents visible={isLoading} />;
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.infoContainer}>
        <View style={styles.upperContainer}>
          <View style={styles.profileImageContainer}>
            <Image
              source={
                profileImageUrl
                  ? { uri: profileImageUrl }
                  : require("../../../assets/images/defaultPlaceholder.png")
              }
              width={64}
              height={64}
              style={styles.profileImage}
              onError={() => setProfileImageUrl("")}
            />
            <TouchableOpacity
              style={styles.cameraIcon}
              onPress={() => setOpenImagePickerModal(true)}>
              <View style={styles.cameraIconWrapper}>
                <IconCamera width={18} height={18} />
              </View>
            </TouchableOpacity>
          </View>
          <TextInput
            style={[
              styles.name,
              { color: isFocused ? Colors.light : Colors.dark },
            ]}
            value={name ?? "NaN"}
            editable={isFocused}
            onChangeText={setName}
          />
        </View>

        {/* Top Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailTopContainer}>
            {(Object.keys(details) as (keyof UserDetails)[]).map(
              (key, index) => (
                <View
                  key={key}
                  style={[
                    styles.detailItem,
                    index === 1 && styles.detailItemWithBorders,
                  ]}>
                  <Text style={styles.topDetailTitle}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </Text>
                  <TextInput
                    style={[
                      styles.topDetailValue,
                      { color: isFocused ? Colors.light : Colors.primary },
                    ]}
                    editable={isFocused}
                    onChangeText={(value) => {
                      if (index === 0) {
                        setDetails({ ...details, weight: Number(value) });
                      } else if (index === 1) {
                        setDetails({ ...details, height: Number(value) });
                      } else {
                        setDetails({ ...details, age: Number(value) });
                      }
                    }}>
                    {details[key] ?? "NaN"}
                  </TextInput>
                </View>
              )
            )}
          </View>

          <TouchableOpacity
            onPress={() => {
              setIsFocused(!isFocused);
              if (!!isFocused) {
                handleDetailsUpdate();
              }
            }}
            style={[
              styles.editProfileButton,
              { backgroundColor: isFocused ? Colors.primary : Colors.white },
            ]}>
            <Text
              style={[
                styles.editProfileButtonText,
                { color: isFocused ? Colors.white : Colors.secondary },
              ]}>
              {isFocused ? "Update Profile" : "Edit Profile"}
            </Text>
          </TouchableOpacity>

          {/* Bottom Details */}
          <View style={styles.detailBottomContainer}>
            {/* Email */}
            <TouchableOpacity
              style={styles.bottomDetailContainer}
              onPress={() => {
                setOpenEditModal(true);
                setSelectedType(EditProfileModalType.EMAIL);
              }}>
              <Text style={styles.bottomDetailTitle}>Email</Text>
              <Text style={styles.bottomDetailValue}>{email ?? "NaN"}</Text>
              <IconRightArrow style={styles.rightArrowIcon} />
            </TouchableOpacity>

            {/* Seperator Line */}
            <View style={styles.seperator}></View>

            {/* Password */}
            <TouchableOpacity
              style={styles.bottomDetailContainer}
              onPress={() => {
                setOpenEditModal(true);
                setSelectedType(EditProfileModalType.PASSWORD);
              }}>
              <Text style={styles.bottomDetailTitle}>Password</Text>
              <Text style={styles.bottomDetailValue}>Change Password</Text>
              <IconRightArrow style={styles.rightArrowIcon} />
            </TouchableOpacity>
          </View>

          {/* Settings Section */}
          <View>
            <Text style={styles.settingsTitle}>Settings</Text>
            <View style={styles.settingsContainer}>
              <View style={styles.settingsRow}>
                <IconNotification fill={Colors.dark} width={16} height={18} />
                <Text style={styles.settingsText}>Notifications</Text>
              </View>

              <ToggleSwitch
                value={notificationSetting}
                onToggle={handleToggleSettings}
              />
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            onPress={handleLogout}
            style={styles.logoutContainer}>
            <View style={styles.logoutButton}>
              <IconLogout />
              <Text style={styles.logoutText}>Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <EditProfileModal
        visible={openEditModal}
        onClose={() => {
          setOpenEditModal(false);
        }}
        initialData={
          selectedType === EditProfileModalType.EMAIL ? email : password
        }
        onUpdate={handleCredentialsUpdate}
        type={selectedType}
      />

      <ImagePickerModal
        visible={openImagePickerModal}
        onClose={() => setOpenImagePickerModal(false)}
        onImageSelected={handleImageSelected}
      />
    </View>
  );
};

const detailTitle = {
  color: Colors.neutralGray,
  fontSize: 12,
  fontFamily: Fonts.PoppinsMedium,
};

const detailValue = {
  fontSize: 14,
  fontFamily: Fonts.PoppinsSemiBold,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  infoContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  upperContainer: {
    alignSelf: "center",
  },
  profileImageContainer: {
    position: "relative",
    alignSelf: "center",
  },
  profileImage: {
    borderRadius: 64,
    width: 90,
    height: 90,
    boxShadow: `2px 4px 4px ${Colors.blackShadow}`,
  },
  cameraIconWrapper: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: Colors.dark,
    padding: 6,
    borderRadius: 16,
  },
  cameraIcon: {
    boxShadow: `2px 4px 6px ${Colors.blackShadow}`,
    borderRadius: 16,
  },
  name: {
    fontSize: 18,
    fontFamily: Fonts.PoppinsBold,
    marginTop: 8,
    textAlign: "center",
  },
  detailsContainer: {
    marginTop: 12,
    marginBottom: 24,
  },
  detailTopContainer: {
    backgroundColor: Colors.white,
    minWidth: 328,
    height: 95,
    borderTopStartRadius: 18,
    borderTopEndRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  topDetailTitle: {
    ...detailTitle,
  },
  topDetailValue: {
    ...detailValue,
  },
  detailBottomContainer: {
    marginTop: 40,
    minWidth: 330,
    height: 165,
    backgroundColor: Colors.white,
    borderRadius: 18,
  },
  bottomDetailContainer: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    position: "relative",
  },
  bottomDetailTitle: {
    ...detailTitle,
    marginBottom: 4,
  },
  bottomDetailValue: {
    ...detailValue,
    color: Colors.primary,
  },
  seperator: {
    borderWidth: 0.2,
    width: "100%",
    borderColor: Colors.seperatorLine,
  },
  rightArrowIcon: {
    position: "absolute",
    right: 16,
    top: 32,
  },
  detailItem: {
    width: 96,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  detailItemWithBorders: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderLeftColor: Colors.seperatorLine,
    borderRightColor: Colors.seperatorLine,
  },
  editProfileButton: {
    marginTop: 5,
    height: 50,
    width: "100%",
    borderBottomEndRadius: 64,
    borderBottomStartRadius: 64,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: `4px 4px 4px ${Colors.transparency.lightBlue}`,
  },
  editProfileButtonText: {
    fontSize: 15,
    fontFamily: Fonts.PoppinsExtraBold,
  },
  settingsTitle: {
    marginLeft: 8,
    marginTop: 32,
    fontSize: 16,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary,
  },
  settingsContainer: {
    marginTop: 8,
    backgroundColor: Colors.white,
    borderRadius: 18,
    height: 60,
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingsText: {
    marginLeft: 16,
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary,
    paddingTop: 3,
  },
  logoutContainer: {
    marginTop: 56,
    marginBottom: 12,
  },
  logoutButton: {
    height: 55,
    width: "100%",
    flexDirection: "row",
    backgroundColor: Colors.dark,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    marginLeft: 8,
    paddingTop: 4,
    color: Colors.white,
    fontFamily: Fonts.PoppinsBold,
    fontSize: 18,
  },
});

export default ProfileScreen;
