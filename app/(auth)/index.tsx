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
import FacebookAuthComponents from "../../components/FacebookAuthComponents";
import GoogleAuthComponents from "../../components/GoogleAuthComponents";
import LoadingOverlayComponents from "../../components/LoadingOverlayComponents";
import LogoWithName from "../../components/LogoWithName";
import { API } from "../../config/API";
import Colors from "../../constants/Colors";
import { useAuth } from "../../providers/AuthProvider";
import { useToast } from "../../providers/ToastProvider";
import { apiService } from "../../services/APIService";
import { navigation } from "../../util/navigation";
import SplashScreen from "../splash";
import styles from "./styles";

const LoginScreen = () => {
  // Provider
  const { login, isLoading: authLoading, isAuthenticated } = useAuth();
  const { handleErrorResponse } = useToast();

  // State
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleLogin = () => {
    if (!email || !password) {
      handleErrorResponse("Email and Password are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      handleErrorResponse("Please enter a valid email");
      return;
    }

    if (password.length < 8) {
      handleErrorResponse("Password must be at least 8 characters long");
      return;
    }

    setIsLoading(true);

    const body = {
      email: email.trim(),
      password: password.trim(),
    };

    apiService
      .post(API.auth.login, body)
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
        handleErrorResponse(error.response.data.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  if (authLoading || isAuthenticated) {
    return <SplashScreen />;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScrollView style={styles.container}>
        {/* Loading Overlay */}
        <LoadingOverlayComponents visible={isLoading} />

        {/* Logo */}
        <View>
          <LogoWithName />
        </View>

        {/* Text Inputs */}
        <KeyboardAwareScrollView style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={Colors.gray}
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
          />

          <View style={styles.passwordInputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={Colors.gray}
              textContentType="password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={25}
                color={Colors.primary}
              />
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>

        <TouchableOpacity style={styles.submitButton} onPress={handleLogin}>
          <Text style={styles.submitButtonText}>LOG IN</Text>
        </TouchableOpacity>

        {/* Forgot Password */}
        <View style={styles.forgotPasswordContainer}>
          <Text style={styles.forgotPasswordText}>Forgot Password? </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.auth.forgotPassword();
            }}>
            <Text style={styles.resetNowText}>Reset Now</Text>
          </TouchableOpacity>
        </View>

        {/* Separator */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <View style={styles.orContainer}>
            <Text style={styles.orText}>Or</Text>
          </View>
          <View style={styles.separatorLine} />
        </View>

        {/* Social Login Buttons */}
        <View style={styles.socialButtonsContainer}>
          <GoogleAuthComponents />
          <FacebookAuthComponents />
        </View>

        {/* Sign Up Link */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}> Don&apos;t Have an Account? </Text>
          <TouchableOpacity onPress={() => navigation.auth.register()}>
            <Text style={styles.signUpLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

export default LoginScreen;
