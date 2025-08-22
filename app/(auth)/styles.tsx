import { StyleSheet } from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 25,
    paddingTop: 130,
    paddingBottom: 30,
    position: "relative",
  },
  backButtonContainer: {
    position: "absolute",
    zIndex: 999,
    top: -115,
    left: -10,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    marginTop: 50,
    marginBottom: 25,
  },
  passwordInputContainer: {
    marginTop: 15,
    position: "relative",
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light,
    borderRadius: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary,
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: 12.5,
  },
  submitButton: {
    backgroundColor: Colors.dark,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: Fonts.PoppinsBold,
  },
  forgotPasswordContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 35,
  },
  forgotPasswordText: {
    color: Colors.gray,
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
  },
  resetNowText: {
    color: Colors.primary,
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    textDecorationLine: "underline",
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.lightGray,
  },
  orContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    marginHorizontal: 15,
  },
  orText: {
    color: Colors.gray,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
  },
  socialButtonsContainer: {
    flexDirection: "row",
    alignSelf: "center",
    marginBottom: 30,
  },
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },
  signUpText: {
    color: Colors.gray,
    fontSize: 14,
    fontFamily: Fonts.PoppinsRegular,
  },
  signUpLink: {
    color: Colors.primary,
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
  },
  forgotPasswordTitleContainer: {
    marginTop: 50,
    marginBottom: -35,
  },
  forgotPasswordTitle: {
    color: Colors.primary,
    fontSize: 16,
    fontFamily: Fonts.PoppinsBold,
    textAlign: "center",
    marginBottom: 8,
  },
  forgotPasswordDescription: {
    color: Colors.secondary,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: "center",
  },
});

export default styles;
