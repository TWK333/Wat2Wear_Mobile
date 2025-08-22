import { SafeAreaView, View, Text, StyleSheet } from "react-native";

const OutfitPlannerScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text>Outfit Planner Screen</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default OutfitPlannerScreen;
