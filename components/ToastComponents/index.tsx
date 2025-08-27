import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onHide?: () => void;
  onPress?: () => void;
}

const ToastComponent: React.FC<ToastProps> = ({
  visible,
  message,
  type = "info",
  duration = 3000,
  onHide,
  onPress,
}) => {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (visible && message) {
      showToast();
    } else {
      hideToast();
    }
  }, [visible, message, type]);

  const showToast = () => {
    // Reset animation values
    translateY.setValue(-100);
    opacity.setValue(0);
    scale.setValue(0.8);

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start(() => {});

    // Auto-hide after duration
    if (duration > 0) {
      setTimeout(() => {
        hideToast();
      }, duration);
    }
  };

  const hideToast = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.8,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onHide?.();
    });
  };

  const getToastStyle = () => {
    switch (type) {
      case "success":
        return styles.successToast;
      case "error":
        return styles.errorToast;
      case "warning":
        return styles.warningToast;
      case "info":
      default:
        return styles.infoToast;
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return "checkmark-circle";
      case "error":
        return "close-circle";
      case "warning":
        return "warning";
      case "info":
      default:
        return "information-circle";
    }
  };

  const getIconColor = () => {
    switch (type) {
      case "success":
        return "#7BC153"; // Green color from Figma
      case "error":
        return "#FF1A51"; // Red color from Figma
      case "warning":
        return "#FFA500";
      case "info":
      default:
        return Colors.primary;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case "success":
        return "#7BC153"; // Green border from Figma
      case "error":
        return "#FF1A51"; // Red border from Figma
      case "warning":
        return "#FFA500";
      case "info":
      default:
        return Colors.primary;
    }
  };

  const getShadowColor = () => {
    switch (type) {
      case "success":
        return "rgba(123, 193, 83, 0.25)"; // Green shadow from Figma
      case "error":
        return "rgba(255, 26, 81, 0.25)"; // Red shadow from Figma
      case "warning":
        return "rgba(255, 165, 0, 0.25)";
      case "info":
      default:
        return Colors.blackShadow;
    }
  };

  // Don't render if not visible or no message
  if (!visible || !message) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        getToastStyle(),
        {
          transform: [{ translateY }, { scale }],
          opacity,
          borderLeftColor: getBorderColor(),
          shadowColor: getShadowColor(),
        },
      ]}>
      <TouchableOpacity
        style={styles.toastContent}
        onPress={onPress}
        activeOpacity={0.8}>
        <View style={styles.iconContainer}>
          <Ionicons name={getIcon() as any} size={20} color={getIconColor()} />
        </View>
        <Text
          style={[styles.message, { color: getIconColor() }]}
          numberOfLines={2}>
          {message}
        </Text>
        <TouchableOpacity style={styles.closeButton} onPress={hideToast}>
          <View style={styles.closeIconContainer}>
            <View
              style={[
                styles.closeIconLine,
                {
                  backgroundColor: getIconColor(),
                  transform: [{ rotate: "45deg" }],
                },
              ]}
            />
            <View
              style={[
                styles.closeIconLine,
                {
                  backgroundColor: getIconColor(),
                  transform: [{ rotate: "-45deg" }],
                },
              ]}
            />
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 40, // Increased from 60 to avoid status bar conflicts
    left: 16,
    right: 16,
    zIndex: 99999, // Increased z-index
    elevation: 20, // Increased elevation for Android
  },
  toastContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 5, // Match Figma design
    backgroundColor: "#FEFBFB", // Light background from Figma
    borderLeftWidth: 1, // Match Figma design
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
    minHeight: 50, // Ensure minimum height
  },
  iconContainer: {
    marginRight: 12,
    width: 20,
    alignItems: "center",
  },
  message: {
    flex: 1,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
    lineHeight: 17,
    textAlign: "left",
  },
  closeButton: {
    marginLeft: 12,
    padding: 4,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  closeIconContainer: {
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  closeIconLine: {
    position: "absolute",
    width: 12,
    height: 2,
    borderRadius: 1,
  },
  successToast: {
    // Styles will be applied dynamically
  },
  errorToast: {
    // Styles will be applied dynamically
  },
  warningToast: {
    // Styles will be applied dynamically
  },
  infoToast: {
    // Styles will be applied dynamically
  },
});

export default ToastComponent;
