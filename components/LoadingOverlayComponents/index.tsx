import React from "react";
import { View, StyleSheet, Modal } from "react-native";
import LottieView from "lottie-react-native";
import Colors from "../../constants/Colors";

const LoadingOverlayComponents = (props: {
  visible: boolean;
  unique?: boolean;
}) => {
  if (!props.visible) return null;

  const path = props.unique
    ? require("../../assets/animations/clothesLoading.json")
    : require("../../assets/animations/waterLoading.json");

  return (
    <Modal transparent animationType="fade" visible={props.visible}>
      <View style={styles.overlay}>
        <LottieView
          source={path}
          autoPlay
          loop
          style={{
            width: props.unique ? 160 : 130,
            height: props.unique ? 160 : 130,
          }}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default LoadingOverlayComponents;
