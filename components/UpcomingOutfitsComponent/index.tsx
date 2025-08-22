import { memo } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { UpcomingOutfitsPropsType } from "../../types/ScheduleType";
import extractDate from "../../util/extractDate";

const UpcomingOutfitsComponent = (props: UpcomingOutfitsPropsType) => {
  const { date, scheduledOutfits } = props;

  return (
    <TouchableOpacity onPress={() => {}} style={styles.container}>
      <View style={styles.scheduledOutfitsContainer}>
        <Text style={styles.dateText}>
          {extractDate(
            date.toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          )}
        </Text>
        <View style={styles.imagesContainer}>
          {scheduledOutfits.map((outfit: any, index: number) => (
            <View key={index}>
              <Image
                source={{ uri: outfit.url }}
                style={{ width: 35, height: 35 }}
              />
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    paddingVertical: 9,
    paddingLeft: 8,
    height: 65,
    marginBottom: 8,
    justifyContent: "center",
  },
  scheduledOutfitsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 14,
    color: Colors.primary,
    minWidth: 100,
  },
  imagesContainer: {
    flexDirection: "row",
    gap: 3,
  },
});

export default memo(UpcomingOutfitsComponent);
