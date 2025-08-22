import { View, Text, StyleSheet, Image } from "react-native";
import Fonts from "../../constants/Fonts";
import Colors from "../../constants/Colors";
import Logo from "../../assets/icons/IconLogo";

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Logo width={120} height={66} />
      <Text style={styles.title}>Wat2Wear</Text>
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
});

export default SplashScreen;
