import { View, Text, StyleSheet } from "react-native";
import Fonts from "../../constants/Fonts";
import Colors from "../../constants/Colors";
import { EmptyComponentType } from "../../constants/Enums";

interface EmptyComponentsProps {
  type: EmptyComponentType;
}

const EmptyComponents = ({ type }: EmptyComponentsProps) => {
  return (
    <View style={styles.emptyStateContainer}>
      <Text style={styles.emptyStateText}>No {type} available</Text>
      <Text style={styles.emptyStateSubtext}>Create some {type} first</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyStateContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyStateText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 18,
    color: Colors.primary,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 14,
    color: Colors.neutralGray,
    textAlign: "center",
  },
});

export default EmptyComponents;
