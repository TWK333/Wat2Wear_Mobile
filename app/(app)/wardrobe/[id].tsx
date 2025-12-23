import { Ionicons } from "@expo/vector-icons";
import { createSelector } from "@reduxjs/toolkit";
import * as FileSystem from "expo-file-system";
import { useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useCallback, useMemo, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { FloatingAction } from "react-native-floating-action";
import { useDispatch, useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import IconDelete from "../../../assets/icons/IconDelete";
import IconEdit from "../../../assets/icons/IconEdit";
import IconShare from "../../../assets/icons/IconShare";
import DeleteConfirmationModal from "../../../components/DeleteConfirmationModal";
import EditItemDetailModal from "../../../components/EditItemDetailModal";
import HeaderWithTitle from "../../../components/Header/HeaderWithTitle";
import { API } from "../../../config/API";
import Colors from "../../../constants/Colors";
import Fonts from "../../../constants/Fonts";
import { useToast } from "../../../providers/ToastProvider";
import { RootState } from "../../../redux";
import { setOutfit } from "../../../redux/outfit";
import { setWardrobe } from "../../../redux/wardrobe";
import { apiService } from "../../../services/APIService";
import {
  capitalizeFirstLetter,
  extractItemLabel,
} from "../../../util/extractItemLabel";
import { navigation } from "../../../util/navigation";

const wardrobeSelector = createStructuredSelector(
  {
    wardrobeData: (state: RootState) => state.wardrobe?.wardrobeValues ?? [],
    outfitData: (state: RootState) => state.outfit?.outfitValues ?? [],
    outfitSchedule: (state: RootState) =>
      state.outfit?.outfitScheduleValues ?? [],
  },
  createSelector
);

const WardrobeItemDetailsScreen = () => {
  // Params
  const { id, isOutfit } = useLocalSearchParams<{
    id: string;
    isOutfit: string;
  }>();
  const outfitFlag = isOutfit === "true";

  // Provider
  const { handleErrorResponse, handleSuccessResponse } = useToast();

  // Redux
  const { wardrobeData, outfitData, outfitSchedule } =
    useSelector(wardrobeSelector);
  const dispatch = useDispatch();

  // State
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [isSharing, setIsSharing] = useState(false);

  // Memoized variables
  const itemDetails = useMemo(() => {
    const item = outfitFlag
      ? outfitData.filter((item) => item.id === id)
      : wardrobeData.filter((item) => item.id === id);

    return item[0];
  }, [outfitFlag, outfitData, wardrobeData, id]);

  const isFavourite = useMemo(
    () => itemDetails?.isFavourite || false,
    [itemDetails]
  );

  const disableDelete = useMemo(() => {
    return outfitFlag
      ? outfitSchedule.find((item) => item.outfit.id === id)
      : outfitData.find((item) =>
          item.clothingItems.find((i) => {
            return i.id === id;
          })
        );
  }, [outfitFlag, outfitSchedule, outfitData, id]);

  if (!itemDetails) return null;

  // Common variables
  const labels =
    !outfitFlag && itemDetails && "details" in itemDetails
      ? extractItemLabel(itemDetails.details?.label || "")
      : [];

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
    const apiUrl = outfitFlag
      ? API.outfits.delete.replace(":id", id)
      : API.clothingItems.delete.replace(":id", id);

    if (disableDelete) {
      handleErrorResponse(
        outfitFlag
          ? "Cannot delete item, it is being used in outfit schedules"
          : "Cannot delete item, it is being used in outfits"
      );

      return;
    }

    apiService
      .delete(apiUrl)
      .then((response) => {
        if (response.status === 200) {
          if (outfitFlag) {
            const items = outfitData.filter((item) => item.id !== id);
            dispatch(setOutfit(items));
            handleSuccessResponse("Outfit item deleted successfully");
            navigation.app.outfitPlanner();
            return;
          }
          navigation.app.wardrobe();

          // Remove the deleted item from the Redux store
          const items = wardrobeData.filter((item) => item.id !== id);
          dispatch(setWardrobe(items));

          handleSuccessResponse("Clothing item deleted successfully");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
        navigation.app.wardrobe();
      });
  };

  const handleShare = async () => {
    if (isSharing) return; // Prevent multiple simultaneous shares

    setIsSharing(true);

    try {
      // Check if sharing is available
      if (!(await Sharing.isAvailableAsync())) {
        handleErrorResponse("Sharing is not available on this device");
        return;
      }

      // Create a unique filename to avoid conflicts
      const timestamp = Date.now();
      const fileExtension = itemDetails?.imageUrl.includes(".webp")
        ? ".webp"
        : ".jpg";
      const fileName = `item_${timestamp}${fileExtension}`;
      const fileUri = FileSystem.documentDirectory + fileName;

      // Download the image
      const downloadResult = await FileSystem.downloadAsync(
        itemDetails?.imageUrl,
        fileUri
      );

      if (downloadResult.status !== 200) {
        handleErrorResponse("Failed to load image");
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
    const apiUrl = outfitFlag
      ? API.outfits.update.replace(":id", id)
      : API.clothingItems.update.replace(":id", id);

    apiService
      .patch(apiUrl, data)
      .then((response) => {
        if (response.status === 200) {
          if (outfitFlag) {
            dispatch(
              setOutfit(
                outfitData.map((item) =>
                  item.id === id
                    ? {
                        ...item,
                        isFavourite: data.isFavourite ?? item.isFavourite,
                      }
                    : item
                )
              )
            );
            handleSuccessResponse("Outfit updated successfully");
          } else {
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
            handleSuccessResponse("Clothing item updated successfully");
          }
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
        <HeaderWithTitle title={outfitFlag ? "Outfits" : "Item Details"} />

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

          {!outfitFlag && itemDetails && "details" in itemDetails && (
            <>
              {/* Title & Chips */}
              <View style={styles.headerSection}>
                <Text numberOfLines={2} style={styles.itemTitle}>
                  {capitalizeFirstLetter(itemDetails?.name || "NaN")}
                </Text>

                <View style={styles.chipsRow}>
                  {labels.map((item) => (
                    <View key={`itemDetails-${item}`} style={styles.chip}>
                      <Text style={styles.chipText}>
                        {capitalizeFirstLetter(item)}
                      </Text>
                    </View>
                  ))}
                </View>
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
            </>
          )}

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
            ...(!outfitFlag
              ? [
                  {
                    icon: <IconEdit />,
                    name: "edit",
                    color: Colors.white,
                  },
                ]
              : []),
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
              setShowDeleteModal(true);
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
      <DeleteConfirmationModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirmDelete={handleDelete}
        itemType={outfitFlag ? "outfit" : "clothing item"}
        itemName={
          outfitFlag
            ? `Outfit #${itemDetails?.id?.slice(-6)}`
            : (itemDetails as any)?.name || undefined
        }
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
    gap: 6,
  },
  chip: {
    marginRight: 10,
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
