import { createSelector } from "@reduxjs/toolkit";
import * as Location from "expo-location";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { OneSignal } from "react-native-onesignal";
import { useDispatch, useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import { API } from "../../config/API";
import { useAuth } from "../../providers/AuthProvider";
import { RootState } from "../../redux";
import { setLocation } from "../../redux/common";
import { setAppEnums } from "../../redux/enums";
import { setNotifications } from "../../redux/notifications";
import { setOutfit, setOutfitSchedule } from "../../redux/outfit";
import { setEnableNotifications } from "../../redux/settings";
import { setWardrobe } from "../../redux/wardrobe";
import { apiService } from "../../services/APIService";
import SplashScreen from "../splash";

const tabSelector = createStructuredSelector(
  {
    notificationSetting: (state: RootState) =>
      state.settings?.enableNotifications ?? false,
  },
  createSelector
);

export default function AppLayout() {
  // Provider
  const { isLoading, isAuthenticated } = useAuth();

  // Redux
  const dispatch = useDispatch();
  const { notificationSetting } = useSelector(tabSelector);

  useEffect(() => {
    if (isAuthenticated) {
      getUserLocation();
      getAppEnums();
      getUserSettings();
      getWardrobeData();
      getOutfitData();
      getOutfitScheduleData();
      getNotificationData();
    }
  }, []);

  useEffect(() => {
    OneSignal.User.addTag(
      "notifications_enabled",
      notificationSetting ? "true" : "false"
    );
  }, [notificationSetting]);

  useEffect(() => {
    const onForeground = (event: any) => {
      event.getNotification().display(); // Always display
      getNotificationData(); // Always refresh in-app notification data if new notification is coming in
    };

    OneSignal.Notifications.addEventListener(
      "foregroundWillDisplay",
      onForeground
    );
    return () => {
      OneSignal.Notifications.removeEventListener(
        "foregroundWillDisplay",
        onForeground
      );
    };
  }, []);

  const getUserSettings = async () => {
    return await apiService
      .get(API.userSettings.getById)
      .then((response) => {
        if (response.status === 200) {
          dispatch(
            setEnableNotifications(response.data.data.allowNotification)
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getAppEnums = async () => {
    apiService
      .get(API.enums.list)
      .then((response) => {
        if (response.status === 200) {
          dispatch(setAppEnums(response.data.data));
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getWardrobeData = () => {
    apiService
      .get(API.clothingItems.list)
      .then((response) => {
        if (response.status === 200) {
          dispatch(setWardrobe(response.data.data));
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getOutfitData = () => {
    apiService
      .get(API.outfits.list)
      .then((response) => {
        if (response.status === 200) {
          dispatch(setOutfit(response.data.data));
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getOutfitScheduleData = () => {
    apiService
      .get(API.outfitSchedules.getByUser)
      .then((response) => {
        if (response.status === 200) {
          dispatch(setOutfitSchedule(response.data.data));
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getUserLocation = async () => {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Highest,
    });

    // Get latitude and longitude from the location object
    const latitude = location.coords.latitude;
    const longitude = location.coords.longitude;

    dispatch(setLocation({ latitude, longitude }));
  };

  const getNotificationData = () => {
    apiService
      .get(API.notifications.list)
      .then((response) => {
        if (response.status === 200) {
          dispatch(setNotifications(response.data.data));
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if (!isAuthenticated) {
    return;
  }

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Stack>
      {/* Tabs */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* Notifications */}
      <Stack.Screen
        name="notifications/index"
        options={{
          title: "Notifications",
          headerShown: false,
        }}
      />
      {/* Clothing Item or Outfits Details */}
      <Stack.Screen
        name="wardrobe/[id]"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
