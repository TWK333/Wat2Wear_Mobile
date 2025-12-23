import { memo } from "react";
import { View, Text, StyleSheet, Image, FlatList } from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import extractDate from "../../util/extractDate";
import { RootState } from "../../redux";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import EmptyComponents from "../EmptyComponents";
import { EmptyComponentType } from "../../constants/Enums";

const homeSelector = createStructuredSelector(
  {
    outfitScheduleData: (state: RootState) =>
      state.outfit?.outfitScheduleValues ?? [],
  },
  createSelector
);

const UpcomingOutfitsComponent = () => {
  // Redux
  const { outfitScheduleData } = useSelector(homeSelector);

  const formatDate = (date: string) => {
    const dateObj = new Date(date);
    return extractDate(
      dateObj.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    );
  };

  if (outfitScheduleData.length === 0) {
    return <EmptyComponents type={EmptyComponentType.OUTFIT} />;
  }

  return (
    <>
      {outfitScheduleData.map((scheduledItem) => {
        const formattedData = formatDate(scheduledItem.scheduleDate);

        return (
          <View key={scheduledItem.id} style={styles.container}>
            <View style={styles.scheduledOutfitsContainer}>
              <Text style={styles.dateText}>{formattedData}</Text>
              <FlatList
                showsHorizontalScrollIndicator={false}
                data={scheduledItem.outfit.clothingItems}
                renderItem={({ item }) => (
                  <View key={item.id}>
                    <Image
                      source={{ uri: item.imageUrl }}
                      style={{ width: 50, height: 50 }}
                    />
                  </View>
                )}
                keyExtractor={(item) => item.id}
                horizontal
              />
            </View>
          </View>
        );
      })}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    paddingVertical: 9,
    paddingHorizontal: 16,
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
    gap: 4,
  },
});

export default memo(UpcomingOutfitsComponent);
