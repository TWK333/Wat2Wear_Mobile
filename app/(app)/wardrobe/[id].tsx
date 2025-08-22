import { Ionicons } from "@expo/vector-icons";
import { createSelector } from "@reduxjs/toolkit";
import * as FileSystem from "expo-file-system";
import { useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { FloatingAction } from "react-native-floating-action";
import { useDispatch, useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import IconDelete from "../../../assets/icons/IconDelete";
import IconEdit from "../../../assets/icons/IconEdit";
import IconShare from "../../../assets/icons/IconShare";
import EditItemDetailModal from "../../../components/EditItemDetailModal";
import HeaderWithTitle from "../../../components/Header/HeaderWithTitle";
import { API } from "../../../config/API";
import Colors from "../../../constants/Colors";
import Fonts from "../../../constants/Fonts";
import { RootState } from "../../../redux";
import { setWardrobe } from "../../../redux/wardrobe";
import { apiService } from "../../../services/APIService";
import {
  capitalizeFirstLetter,
  extractItemLabel,
} from "../../../util/extractItemLabel";
import handleErrorResponse from "../../../util/handleErrorResponse";
import { navigation } from "../../../util/navigation";

const wardrobeSelector = createStructuredSelector(
  {
    wardrobeData: (state: RootState) => state.wardrobe?.wardrobeValues ?? [],
  },
  createSelector
);

const WardrobeItemDetailsScreen = () => {
  // Params
  const { id } = useLocalSearchParams<{ id: string }>();

  // Redux
  const { wardrobeData } = useSelector(wardrobeSelector);
  const dispatch = useDispatch();

  // State
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [isSharing, setIsSharing] = useState(false);

  // Memoized variables
  const itemDetails = useMemo(() => {
    const item = wardrobeData.filter((item) => {
      return item.id === id;
    });
    return item[0];
  }, [wardrobeData, id]);

  const isFavourite = useMemo(
    () => itemDetails?.isFavourite || false,
    [itemDetails]
  );

  // Common variables
  const labels = extractItemLabel(itemDetails?.details?.label || "");

  const handleEdit = (
    name: string,
    details: { size: string; brand: string }
  ) => {
    const data = {
      name: name || undefined,
      details: {
        size: details?.size || undefined,
        brand: details?.brand || undefined,
      },
    };

    handleUpdateItemDetails(data);

    setShowEditModal(false);
  };

  const handleDelete = () => {
    apiService
      .delete(API.clothingItems.delete.replace(":id", id))
      .then((response) => {
        if (response.status === 200) {
          // Remove the deleted item from the Redux store
          dispatch(setWardrobe(wardrobeData.filter((item) => item.id !== id)));

          navigation.goBack();
          //   Toast success message
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      });
  };

  const handleShare = async () => {
    if (isSharing) return; // Prevent multiple simultaneous shares

    setIsSharing(true);

    try {
      // Check if sharing is available
      if (!(await Sharing.isAvailableAsync())) {
        // Toast error message
        // Alert.alert("Error", "Sharing is not available on this device");
        return;
      }

      // Create a unique filename to avoid conflicts
      const timestamp = Date.now();
      const fileExtension = itemDetails?.imageUrl.includes(".webp")
        ? ".webp"
        : ".jpg";
      const fileName = `item_${timestamp}${fileExtension}`;
      const fileUri = FileSystem.documentDirectory + fileName;
      console.log("File URI:", fileUri);

      // Download the image
      const downloadResult = await FileSystem.downloadAsync(
        itemDetails?.imageUrl,
        fileUri
      );

      if (downloadResult.status !== 200) {
        // Toast error message
        // Alert.alert("Error", "Failed to load image");
        return;
      }

      // Determine MIME type based on file extension
      let mimeType = "image/jpeg";
      if (itemDetails?.imageUrl.includes(".webp")) {
        mimeType = "image/webp";
      } else if (itemDetails?.imageUrl.includes(".png")) {
        mimeType = "image/png";
      }

      // Share the image
      await Sharing.shareAsync(fileUri, {
        mimeType: mimeType,
        UTI: mimeType === "image/webp" ? "public.webp" : "public.jpeg",
      });

      // Clean up the file after sharing
      // Instead of cleaning it immediately, keeping it for a while just in case the user wants to share again
      setTimeout(() => {
        FileSystem.deleteAsync(fileUri, { idempotent: true });
      }, 5000);
    } catch (error) {
      handleErrorResponse(error);
    } finally {
      setIsSharing(false);
    }
  };

  const handleFavourite = () => {
    // Handle favourite action
    handleUpdateItemDetails({ isFavourite: !isFavourite });
  };

  const handleUpdateItemDetails = (data: {
    name?: string;
    details?: { size?: string; brand?: string };
    isFavourite?: boolean;
  }) => {
    apiService
      .patch(API.clothingItems.update.replace(":id", id), data)
      .then((response) => {
        if (response.status === 200) {
          // Update the item details in the Redux store
          dispatch(
            setWardrobe(
              wardrobeData.map((item) =>
                item.id === id
                  ? {
                      ...item,
                      name: data.name ?? item.name,
                      details: {
                        ...item.details,
                        size: data.details?.size ?? item.details.size,
                        brand: data.details?.brand ?? item.details.brand,
                      },
                      isFavourite: data.isFavourite ?? item.isFavourite,
                    }
                  : item
              )
            )
          );
          //   Toast success message
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      });
  };

  return (
    <>
      <View style={styles.container}>
        {/* Header Section */}
        <HeaderWithTitle title={"Item Details"} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Main Image */}
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: itemDetails?.imageUrl }}
              style={styles.image}
            />
          </View>

          {/* Title & Chips */}
          <View style={styles.headerSection}>
            <Text numberOfLines={2} style={styles.itemTitle}>
              {capitalizeFirstLetter(itemDetails?.name || "NaN")}
            </Text>

            <FlatList
              contentContainerStyle={styles.chipsRow}
              data={labels}
              keyExtractor={(item) => item}
              scrollEnabled={false}
              horizontal={false}
              renderItem={({ item }) => (
                <View key={`itemDetails-${item}`} style={styles.chip}>
                  <Text style={styles.chipText}>
                    {capitalizeFirstLetter(item)}
                  </Text>
                </View>
              )}
            />
          </View>

          {/* Details Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Details</Text>

            <View style={styles.detailsRow}>
              <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>Size</Text>
                <Text style={styles.detailValue}>
                  {itemDetails?.details?.size || "NaN"}
                </Text>
              </View>
              <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>Brand</Text>
                <Text style={styles.detailValue}>
                  {itemDetails?.details?.brand || "NaN"}
                </Text>
              </View>
              <View style={styles.detailCol}>
                <Text style={styles.detailLabel}>Color</Text>
                <Text style={styles.detailValue}>
                  {capitalizeFirstLetter(itemDetails?.color || "NaN")}
                </Text>
              </View>
            </View>
          </View>

          {/* Outfits */}
          <View></View>
        </ScrollView>

        <FloatingAction
          color={Colors.dark}
          actions={[
            {
              icon: <IconDelete />,
              name: "delete",
              color: Colors.white,
            },
            {
              icon: <IconEdit />,
              name: "edit",
              color: Colors.white,
            },
            {
              icon: (
                <Ionicons
                  name="heart"
                  size={20}
                  color={isFavourite ? Colors.warning : Colors.primary}
                />
              ),
              name: "favourite",
              color: Colors.white,
            },
            {
              icon: <IconShare />,
              name: "share",
              color: Colors.white,
            },
          ]}
          distanceToEdge={{ vertical: 32, horizontal: 16 }}
          actionsPaddingTopBottom={2}
          onPressItem={(name) => {
            if (name === "edit") {
              setShowEditModal(true);
            } else if (name === "delete") {
              handleDelete();
            } else if (name === "favourite") {
              handleFavourite();
            } else if (name === "share") {
              handleShare();
            }
          }}
        />
      </View>
      <EditItemDetailModal
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        initialData={itemDetails}
        onUpdate={handleEdit}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 13,
  },
  scrollContent: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  imageWrapper: {
    borderRadius: 12,
    backgroundColor: Colors.white,
    padding: 8,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
  },
  headerSection: {
    paddingVertical: 16,
    gap: 12,
    paddingHorizontal: 8,
  },
  itemTitle: {
    fontSize: 22,
    lineHeight: 28,
    color: Colors.primary,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  chipText: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
  },
  card: {
    paddingTop: 16,
    paddingHorizontal: 12,
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    color: Colors.primary,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  detailCol: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: Colors.neutralGray,
    fontFamily: Fonts.PoppinsRegular,
    paddingHorizontal: 4,
  },
  detailValue: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: Fonts.PoppinsMedium,
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: Colors.white,
    borderRadius: 8,
    textAlign: "center",
  },
});

export default WardrobeItemDetailsScreen;
