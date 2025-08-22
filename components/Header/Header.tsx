import { View, StyleSheet, TouchableOpacity } from "react-native";
import Logo from "../../assets/icons/IconLogo";
import IconNotification from "../../assets/icons/IconNotifications";
import Colors from "../../constants/Colors";
import { navigation } from "../../util/navigation";

export default function Header() {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.app.tabs()}>
        <Logo width={57} height={42} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.push.notifications()}>
        <IconNotification width={24} height={22} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: Colors.background,
  },
});
