import { View, Text, StyleSheet } from "react-native";
import Logo from "../assets/icons/IconLogo";
import Fonts from "../constants/Fonts";
import Colors from "../constants/Colors";

const LogoWithName = () => {
  return (
    <View style={styles.container}>
      <Logo width={120} height={66} />
      <Text style={styles.title}>Wat2Wear</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  title: {
    fontSize: 35,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary,
    marginTop: 10,
  },
});

export default LogoWithName;
