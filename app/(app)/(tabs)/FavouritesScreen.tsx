import { Ionicons } from "@expo/vector-icons";
import { createSelector } from "@reduxjs/toolkit";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import EmptyComponents from "../../../components/EmptyComponents";
import LoadingOverlayComponents from "../../../components/LoadingOverlayComponents";
import { API } from "../../../config/API";
import Colors from "../../../constants/Colors";
import { EmptyComponentType } from "../../../constants/Enums";
import { useToast } from "../../../providers/ToastProvider";
import { RootState } from "../../../redux";
import { apiService } from "../../../services/APIService";
import { FavouriteType } from "../../../types/FavouriteType";
import { navigation } from "../../../util/navigation";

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
  const [favouriteData, setFavouriteData] = useState<FavouriteType>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    getFavouriteData();
  }, [wardrobeData, outfitData]);

  const getFavouriteData = async () => {
    try {
      setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingOverlayComponents visible={isLoading} />;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {favouriteData.length === 0 ? (
        <EmptyComponents type={EmptyComponentType.FAVOURITES} />
      ) : (
        <View style={styles.favouritesContainer}>
          <View style={styles.listContainer}>
            {favouriteData.map((favouriteItem, index) => (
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
            ))}
          </View>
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
    alignSelf: "center",
    width: "100%",
  },
  listContainer: {
    flex: 1,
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
