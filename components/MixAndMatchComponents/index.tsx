import { createSelector } from "@reduxjs/toolkit";
import React, { useState } from "react";
import { Animated, Dimensions, Image, StyleSheet, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import Colors from "../../constants/Colors";
import { WardrobeCategoryType } from "../../constants/Enums";
import { RootState } from "../../redux";
import { CategorySelectionType, MixAndMatchType } from "../../types/OutfitType";

const wardrobeSelector = createStructuredSelector(
  {
    categorizedWardrobeData: (state: RootState) =>
      state.wardrobe?.categorizedWardrobeValues ?? [],
    categoryType: (state: RootState) => state.wardrobe?.categoryType ?? [],
  },
  createSelector
);

const { width } = Dimensions.get("window");

const MixAndMatchComponents = ({
  enableCategorySelection,
  setSelectedClothingItems,
}: {
  enableCategorySelection: CategorySelectionType;
  setSelectedClothingItems: React.Dispatch<
    React.SetStateAction<MixAndMatchType>
  >;
}) => {
  // Redux
  const { categorizedWardrobeData, categoryType } =
    useSelector(wardrobeSelector);

  if (!categorizedWardrobeData || !Object.keys(categorizedWardrobeData).length)
    return;

  // Get item size based on category
  const getItemSize = (category: WardrobeCategoryType): number => {
    const baseSize = 220; // Base height of carousel
    switch (category) {
      case WardrobeCategoryType.SHOE:
        return baseSize * 0.85;
      case WardrobeCategoryType.ACCESSORY:
        return baseSize * 0.7;
      case WardrobeCategoryType.BAG:
        return baseSize * 0.8;
      case WardrobeCategoryType.OTHERS:
        return baseSize * 0.7;
      default:
        return baseSize;
    }
  };

  return (
    <View style={styles.container}>
      {categoryType.map((category) => {
        const isEnabled = enableCategorySelection[category];

        return (
          <View
            key={`wrapper-${category}`}
            style={[
              styles.carouselWrapper,
              isEnabled && {
                borderColor: Colors.seperatorLine,
                borderWidth: 0.5,
                marginVertical: 4,
              },
            ]}>
            {isEnabled && (
              <Carousel
                key={category}
                loop
                width={width * 0.95}
                height={220}
                autoPlay={false}
                data={categorizedWardrobeData[category]}
                scrollAnimationDuration={600}
                onSnapToItem={(index) => {
                  setSelectedClothingItems((prev) => ({
                    ...prev,
                    [category]: categorizedWardrobeData[category][index],
                  }));
                }}
                mode="parallax"
                modeConfig={{
                  parallaxScrollingScale: 1,
                  parallaxScrollingOffset: 220,
                  parallaxAdjacentItemScale: 0.55,
                }}
                renderItem={({ item, index, animationValue }) => {
                  const opacity = animationValue.value === 0 ? 1 : 0.4;
                  const scale = animationValue.value === 0 ? 0.9 : 0.8;

                  return (
                    <Animated.View
                      style={[
                        styles.carouselItem,
                        {
                          opacity,
                          transform: [{ scale }],
                        },
                      ]}>
                      <Image
                        source={{ uri: item.imageUrl }}
                        style={{
                          width: getItemSize(category),
                          height: getItemSize(category),
                          flex: 1,
                        }}
                        resizeMode="contain"
                      />
                    </Animated.View>
                  );
                }}
              />
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    borderRadius: 24,
    paddingVertical: 16,
  },
  carouselWrapper: {
    backgroundColor: Colors.white,
    borderRadius: 24,
  },
  carouselItem: {
    borderRadius: 12,
    alignItems: "center",
    alignSelf: "center",
  },
});

export default MixAndMatchComponents;
