import { useEffect, useState } from "react";
import { StyleSheet, BackHandler } from "react-native";
import Animated, { FadeInDown, FadeOutUp } from "react-native-reanimated";
import * as Location from "expo-location";
import { useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import * as Notifications from "expo-notifications";

export default function PermissionGate({
  onAllGranted,
}: {
  onAllGranted: () => void;
}) {
  const [showModal, setShowModal] = useState(true);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();

  const requestAllPermissions = async () => {
    const [locationResult, mediaResult, notificationResult] = await Promise.all(
      [
        Location.requestForegroundPermissionsAsync(),
        MediaLibrary.requestPermissionsAsync(),
        Notifications.requestPermissionsAsync(),
      ]
    );
    const cameraResult = await requestCameraPermission();

    const allGranted =
      locationResult.status === "granted" &&
      mediaResult.status === "granted" &&
      notificationResult.status === "granted" &&
      cameraResult.status === "granted";

    if (allGranted) {
      setShowModal(false);
      onAllGranted();
    } else {
      BackHandler.exitApp(); // Exit the app if permissions are not granted
    }
  };

  useEffect(() => {
    requestAllPermissions();
  }, []);

  if (!showModal) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(500)}
      exiting={FadeOutUp.duration(500)}
      style={styles.overlay}></Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
});
