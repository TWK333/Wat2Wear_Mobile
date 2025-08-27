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
import { apiService } from "../../../services/APIService";
import { API } from "../../../config/API";
import { FavouriteType } from "../../../types/FavouriteType";
import { RootState } from "../../../redux";
import { createSelector } from "@reduxjs/toolkit";
import { createStructuredSelector } from "reselect";
import { useSelector } from "react-redux";
import { navigation } from "../../../util/navigation";
import EmptyComponents from "../../../components/EmptyComponents";
import { EmptyComponentType } from "../../../constants/Enums";
import { useToast } from "../../../providers/ToastProvider";

const wardrobeSelector = createStructuredSelector(
  {
    wardrobeData: (state: RootState) => state.wardrobe?.wardrobeValues ?? [],
    outfitData: (state: RootState) => state.outfit?.outfitValues ?? [],
  },
  createSelector
);

const FavouritesScreen = () => {
  // Provider
  const { handleErrorResponse } = useToast();

  // Redux
  const { wardrobeData, outfitData } = useSelector(wardrobeSelector);

  // State
  const [favouriteData, setFavouriteData] = React.useState<FavouriteType>([]);

  useEffect(() => {
    getFavouriteData();
  }, [wardrobeData, outfitData]);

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
      const outfitFavourited = await apiService
        .get(API.outfits.list, {
          isFavourite: true,
        })
        .then((response) => {
          if (response.status === 200) {
            return response.data.data;
          }
        });

      if (!!clothingItemFavourited || !!outfitFavourited) {
        const favourites: FavouriteType = [
          ...(clothingItemFavourited ?? undefined),
          ...(outfitFavourited ?? undefined),
        ].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        setFavouriteData(favourites);
      }
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {favouriteData.length === 0 ? (
        <EmptyComponents type={EmptyComponentType.FAVOURITES} />
      ) : (
        <View style={styles.favouritesContainer}>
          {favouriteData.map((favouriteItem, index) => (
            <View key={`favourite-${index}`}>
              <View
                key={`${favouriteItem.id}-${index}`}
                style={styles.imageWrapper}>
                <TouchableOpacity
                  onPress={() => {
                    if ("type" in favouriteItem) {
                      navigation.push.wardrobeDetails(
                        favouriteItem.id.toString()
                      );
                    } else {
                      navigation.push.wardrobeDetails(
                        favouriteItem.id.toString(),
                        true
                      );
                    }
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
      )}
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
