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

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState<string>("");

  const handleForgotPassword = () => {
    if (!email) {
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

    const body = {
      email: email.trim().toLowerCase(),
    };

    apiService.post(API.auth.forgotPassword, body).catch((error) => {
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
            Please Enter Your Email to Reset Your Password
          </Text>
        </View>

        {/* Text Inputs */}
        <KeyboardAwareScrollView style={styles.inputContainer}>
          {/* Email */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={Colors.gray}
            textContentType="emailAddress"
            value={email}
            onChangeText={setEmail}
          />
        </KeyboardAwareScrollView>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleForgotPassword}>
          <Text style={styles.submitButtonText}>VERIFY</Text>
        </TouchableOpacity>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

export default ForgotPasswordScreen;
