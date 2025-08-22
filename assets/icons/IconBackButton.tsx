import { router } from "expo-router";
import { StyleSheet, TouchableOpacity } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import Colors from "../../constants/Colors";
import { navigation } from "../../util/navigation";

const IconBackButton = (props: any) => {
  return (
    <TouchableOpacity
      onPress={() => {
        if (router.canGoBack()) {
          navigation.goBack();
        } else {
          navigation.auth.login();
        }
      }}
      style={styles.container}>
      <Svg
        width={35}
        height={35}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}>
        <Rect width={28} height={28} rx={5} fill={Colors.dark} />
        <Path d="M16.5 9l-5 5 5 5" stroke={Colors.background} strokeWidth={2} />
      </Svg>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: 15,
  },
});

export default IconBackButton;
