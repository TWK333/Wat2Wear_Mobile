import { View, Text, StyleSheet } from "react-native";
import Fonts from "../constants/Fonts";
import Colors from "../constants/Colors";
import Logo from "../assets/icons/IconLogo";

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Logo width={120} height={66} />
      <Text style={styles.title}>Wat2Wear</Text>
      <Text style={styles.errorText}>404</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 35,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary,
    marginTop: 10,
  },
  errorText: {
    fontSize: 45,
    fontFamily: Fonts.PoppinsExtraBold,
    color: Colors.warning,
    marginTop: 15,
  },
});

export default SplashScreen;
