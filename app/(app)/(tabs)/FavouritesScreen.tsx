import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../../../constants/Colors";
import handleErrorResponse from "../../../util/handleErrorResponse";
import { apiService } from "../../../services/APIService";
import { API } from "../../../config/API";
import { FavouriteType } from "../../../types/FavouriteType";
import { RootState } from "../../../redux";
import { createSelector } from "@reduxjs/toolkit";
import { createStructuredSelector } from "reselect";
import { useSelector } from "react-redux";
import { navigation } from "../../../util/navigation";

const wardrobeSelector = createStructuredSelector(
  {
    wardrobeData: (state: RootState) => state.wardrobe?.wardrobeValues ?? [],
  },
  createSelector
);

const FavouritesScreen = () => {
  // Redux
  const { wardrobeData } = useSelector(wardrobeSelector);

  // State
  const [favouriteData, setFavouriteData] = React.useState<FavouriteType>([]);

  useEffect(() => {
    getFavouriteData();
  }, [wardrobeData]);

  const getFavouriteData = async () => {
    try {
      // Fetch clothing items that are marked as favourite
      const clothingItemFavourited = await apiService
        .get(API.clothingItems.list, {
          isFavourite: true,
        })
        .then((response) => {
          if (response.status === 200) {
            return response.data.data;
          }
        });

      // Fetch outfits that are marked as favourite
      // const outfitFavourited = await apiService
      //   .get(API.outfits.list, {
      //     isFavourite: true,
      //   })
      //   .then((response) => {
      //     if (response.status === 200) {
      //       return response.data.data;
      //     }
      //   });

      // if (!!clothingItemFavourited || !!outfitFavourited) {
      //   const favourites: FavouriteType = [
      //     ...(clothingItemFavourited ?? undefined),
      //     ...(outfitFavourited ?? undefined),
      //   ].sort(
      //     (a, b) =>
      //       new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      //   );

      //   setFavouriteData(favourites);
      // }

      const favourites: FavouriteType = [...clothingItemFavourited];

      setFavouriteData(favourites);
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Favourites Grid */}
      <View style={styles.favouritesContainer}>
        {favouriteData.map((favouriteItem, index) => (
          <View key={`favourite-${index}`}>
            <View
              key={`${favouriteItem.id}-${index}`}
              style={styles.imageWrapper}>
              <TouchableOpacity
                onPress={() => {
                  navigation.push.wardrobeDetails(favouriteItem.id.toString());
                }}>
                <Image
                  source={{ uri: favouriteItem.imageUrl }}
                  style={styles.favouriteImage}
                />
              </TouchableOpacity>

              {/* Heart Icon */}
              <View style={styles.heartIconContainer}>
                <Ionicons name="heart" size={18} color={Colors.warning} />
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    paddingVertical: 24,
    paddingHorizontal: 32,
  },
  favouritesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 64,
  },
  imageWrapper: {
    width: 140,
    height: 140,
    padding: 4,
    borderRadius: 12,
    backgroundColor: Colors.white,
    position: "relative",
    boxShadow: `0px 2px 6px ${Colors.blackShadow}`,
  },
  favouriteImage: {
    width: "100%",
    height: "100%",
  },
  heartIconContainer: {
    position: "absolute",
    bottom: -3,
    right: -3,
    width: 35,
    height: 35,
    backgroundColor: Colors.white,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: `4px 6px 6px ${Colors.blackShadow}`,
  },
});

export default FavouritesScreen;
