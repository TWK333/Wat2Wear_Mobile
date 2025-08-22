import { Stack } from "expo-router";
import { useAuth } from "../../providers/AuthProvider";
import SplashScreen from "../splash";
import { useEffect } from "react";
import * as Location from "expo-location";
import { useDispatch } from "react-redux";
import { setLocation } from "../../redux/common";
import { apiService } from "../../services/APIService";
import { API } from "../../config/API";
import { setAppEnums } from "../../redux/enums";
import handleErrorResponse from "../../util/handleErrorResponse";

export default function AppLayout() {
  // Provider
  const { isLoading, isAuthenticated } = useAuth();

  // Redux
  const dispatch = useDispatch();

  useEffect(() => {
    const getAppEnums = async () => {
      apiService
        .get(API.enums.list)
        .then((response) => {
          dispatch(setAppEnums(response.data.data));
        })
        .catch((error) => {
          //  Toast error
          handleErrorResponse(error);
        });
    };

    getAppEnums();
  }, [dispatch]);

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    const location = await Location.getCurrentPositionAsync({});

    // Get latitude and longitude from the location object
    const latitude = location.coords.latitude;
    const longitude = location.coords.longitude;

    dispatch(setLocation({ latitude, longitude }));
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

      {/* Clothing Item Details */}
      <Stack.Screen
        name="wardrobe/[id]"
        options={{
          title: "Items Details",
          headerShown: false,
        }}
      />

      {/* <Stack.Screen name="clothing" options={{ headerShown: false }} />

      <Stack.Screen name="outfits" options={{ headerShown: false }} /> */}
    </Stack>
  );
}
