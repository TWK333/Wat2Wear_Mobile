import React, { useState } from "react";
import {
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import LogoWithName from "../../components/LogoWithName";
import Colors from "../../constants/Colors";
import styles from "./styles";
import IconBackButton from "../../assets/icons/IconBackButton";
import { apiService } from "../../services/APIService";
import { API } from "../../config/API";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { navigation } from "../../util/navigation";
import LoadingOverlayComponents from "../../components/LoadingOverlayComponents";
import { useToast } from "../../providers/ToastProvider";

const ResetPasswordScreen = () => {
  // Token
  const { token } = useLocalSearchParams();

  // Provider
  const { handleSuccessResponse, handleErrorResponse } = useToast();

  // State
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<any>({
    password: false,
    confirmPassword: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleForgotPassword = () => {
    setIsLoading(true);

    if (!password || !confirmPassword) {
      handleErrorResponse("Please fill in all fields");
      return;
    }

    if (password.length < 8 || confirmPassword.length < 8) {
      handleErrorResponse("Password must be at least 8 characters long");
      return;
    }

    if (password !== confirmPassword) {
      handleErrorResponse("Passwords do not match");
      return;
    }

    const body = {
      newPassword: password,
      newConfirmPassword: confirmPassword,
    };

    apiService
      .post(
        API.auth.resetPassword,
        body,
        {},
        {
          Authorization: `Bearer ${token}`,
        }
      )
      .then((response) => {
        if (response.status === 201) {
          handleSuccessResponse("Password reset successfully");

          setTimeout(() => {
            navigation.auth.login();
          }, 500);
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
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScrollView style={styles.container}>
        {/* Back Button */}
        <View style={styles.backButtonContainer}>
          <IconBackButton />
        </View>

        {/* Logo */}
        <View>
          <LogoWithName />
        </View>

        <View style={styles.forgotPasswordTitleContainer}>
          <Text style={styles.forgotPasswordTitle}>Forgot Password</Text>
          <Text style={styles.forgotPasswordDescription}>
            Please Enter Your New Password
          </Text>
        </View>

        {/* Text Inputs */}
        <KeyboardAwareScrollView style={styles.inputContainer}>
          {/* Password */}
          <View style={styles.passwordInputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={Colors.gray}
              textContentType="password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword.password}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() =>
                setShowPassword({
                  ...showPassword,
                  password: !showPassword.password,
                })
              }>
              <Ionicons
                name={showPassword.password ? "eye-off" : "eye"}
                size={25}
                color={Colors.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Confirm Password */}
          <View style={styles.passwordInputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor={Colors.gray}
              textContentType="password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword.confirmPassword}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() =>
                setShowPassword({
                  ...showPassword,
                  confirmPassword: !showPassword.confirmPassword,
                })
              }>
              <Ionicons
                name={showPassword.confirmPassword ? "eye-off" : "eye"}
                size={25}
                color={Colors.primary}
              />
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleForgotPassword}>
          <Text style={styles.submitButtonText}>SUBMIT</Text>
        </TouchableOpacity>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

export default ResetPasswordScreen;
