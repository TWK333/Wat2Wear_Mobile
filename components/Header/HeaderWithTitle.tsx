import { View, Text } from "react-native";
import IconBackButton from "../../assets/icons/IconBackButton";
import Fonts from "../../constants/Fonts";
import Colors from "../../constants/Colors";
import { capitalizeFirstLetter } from "../../util/extractItemLabel";

const HeaderWithTitle = ({ title }: { title: string }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 16,
        marginLeft: 8,
        paddingBottom: 24,
      }}>
      <IconBackButton />
      <Text
        style={{
          fontFamily: Fonts.PoppinsBold,
          fontSize: 18,
          color: Colors.primary,
          marginTop: 4,
        }}>
        {capitalizeFirstLetter(title)}
      </Text>
    </View>
  );
};

export default HeaderWithTitle;
