import React, { createContext, useContext, useState, ReactNode } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from "react-native";
import Colors from "../constants/Colors";
import Fonts from "../constants/Fonts";
import IconCancel from "../assets/icons/IconCancel";

interface ToastContextType {
  handleSuccessResponse: (message: string) => void;
  handleErrorResponse: (error: any) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

interface ToastState {
  message: string;
  type: "success" | "error";
  visible: boolean;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toast, setToast] = useState<ToastState>({
    message: "",
    type: "success",
    visible: false,
  });
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(-100));

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type, visible: true });

    // Animate in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto hide after 3 seconds
    setTimeout(() => {
      hideToast();
    }, 3000);
  };

  const hideToast = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    });
  };

  const handleSuccessResponse = (message: string) => {
    showToast(message, "success");
  };

  const handleErrorResponse = (error: any) => {
    let message: string;

    if (typeof error === "string") {
      message = error;
    } else {
      message =
        error?.response?.data?.message || error?.message || "An error occurred";
    }

    showToast(message, "error");
  };

  const getStyle = () => {
    return toast.type === "success"
      ? { color: Colors.success }
      : { color: Colors.warning };
  };

  const getBoxShadow = () => {
    return toast.type === "success"
      ? { boxShadow: `0px 0px 6px 1px ${Colors.success}` }
      : { boxShadow: `0px 0px 6px 1px ${Colors.warning}` };
  };

  return (
    <ToastContext.Provider
      value={{ handleSuccessResponse, handleErrorResponse }}>
      {children}
      {toast.visible && (
        <Animated.View
          style={[
            styles.toastContainer,
            getBoxShadow(),
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}>
          <Text style={[styles.toastText, getStyle()]}>{toast.message}</Text>
          <TouchableOpacity style={styles.cancelIcon} onPress={hideToast}>
            <IconCancel width={15} height={15} color={getStyle().color} />
          </TouchableOpacity>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    top: 45,
    left: 20,
    right: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    zIndex: 9999,
    backgroundColor: Colors.white,
  },
  toastText: {
    color: "white",
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: "center",
  },
  cancelIcon: {
    position: "absolute",
    top: 8,
    right: 8,
  },
});
