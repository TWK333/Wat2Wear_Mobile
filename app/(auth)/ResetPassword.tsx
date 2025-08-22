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
import handleErrorResponse from "../../util/handleErrorResponse";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { navigation } from "../../util/navigation";

const ForgotPasswordScreen = () => {
  // Token
  const { token } = useLocalSearchParams();

  // State
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<any>({
    password: false,
    confirmPassword: false,
  });

  const handleForgotPassword = () => {
    if (!password || !confirmPassword) {
      console.log("Please fill in all fields");
      // Toast the messages
      return;
    }

    if (password.length < 8 || confirmPassword.length < 8) {
      console.log("Please confirm your password");
      // Toast the messages
      return;
    }

    if (password !== confirmPassword) {
      console.log("Passwords do not match");
      // Toast the messages
      return;
    }

    const body = {
      password: password,
      confirmPassword: confirmPassword,
    };

    apiService
      .post(API.auth.resetPassword, body)
      .then((response) => {
        // Toast successfully message
        navigation.auth.login();
      })
      .catch((error) => {
        handleErrorResponse(error);
        // Toast error
      });
  };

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

export default ForgotPasswordScreen;
