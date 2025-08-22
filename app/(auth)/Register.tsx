import { Ionicons } from "@expo/vector-icons";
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
import LoadingOverlayComponents from "../../components/LoadingOverlayComponents";
import { useAuth } from "../../providers/AuthProvider";

const RegisterScreen = () => {
  // Custom Hooks
  const { login } = useAuth();

  // State
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<any>({
    password: false,
    confirmPassword: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleRegister = () => {
    if (!username || !email || !password || !confirmPassword) {
      console.log("Please fill in all fields");
      // Toast the messages

      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.error("Invalid email format");
      // Show toast: "Please enter a valid email"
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
      name: username.trim(),
      email: email.trim(),
      password,
      confirmPassword,
    };

    setIsLoading(true);

    apiService
      .post(API.auth.register, body)
      .then(async (response) => {
        if (response.status === 201) {
          login(
            response.data.data.accessToken,
            response.data.data.refreshToken,
            response.data.data.user
          );
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
        // Toast error
      })
      .finally(() => {
        setTimeout(() => {
          setIsLoading(false);
        }, 3000);
      });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScrollView style={styles.container}>
        {/* Loading Overlay */}
        <LoadingOverlayComponents visible={isLoading} />

        {/* Back Button */}
        <View style={styles.backButtonContainer}>
          <IconBackButton />
        </View>

        {/* Logo */}
        <View>
          <LogoWithName />
        </View>

        {/* Text Inputs */}
        <KeyboardAwareScrollView style={styles.inputContainer}>
          {/* Username */}
          <TextInput
            style={[styles.input, { marginBottom: 15 }]}
            placeholder="Username"
            placeholderTextColor={Colors.gray}
            textContentType="username"
            value={username}
            onChangeText={setUsername}
          />

          {/* Email */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={Colors.gray}
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
          />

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

        <TouchableOpacity style={styles.submitButton} onPress={handleRegister}>
          <Text style={styles.submitButtonText}>SIGN UP</Text>
        </TouchableOpacity>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

export default RegisterScreen;
