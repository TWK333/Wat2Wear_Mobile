import { createSelector } from "@reduxjs/toolkit";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import PagerView from "react-native-pager-view";
import { useDispatch, useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import OutfitCanvaComponent from "../../../components/OutfitCanvaComponent";
import OutfitComponents from "../../../components/OutfitComponents";
import OutfitCreationComponents from "../../../components/OutfitCreationComponents";
import { API } from "../../../config/API";
import Colors from "../../../constants/Colors";
import { WardrobeCategoryType } from "../../../constants/Enums";

import DeleteConfirmationModal from "../../../components/DeleteConfirmationModal";
import LoadingOverlayComponents from "../../../components/LoadingOverlayComponents";
import OutfitScheduleComponents from "../../../components/OutfitScheduleComponents";
import { useToast } from "../../../providers/ToastProvider";
import { RootState } from "../../../redux";
import { setOutfit, setOutfitSchedule } from "../../../redux/outfit";
import { apiService } from "../../../services/APIService";
import {
  CategorySelectionType,
  MixAndMatchType,
  OutfitType,
} from "../../../types/OutfitType";
import { formatDateToYYYYMMDD } from "../../../util/extractDate";

const initialCategorySelectionState: CategorySelectionType = {
  [WardrobeCategoryType.TOP]: false,
  [WardrobeCategoryType.OUTERWEAR]: false,
  [WardrobeCategoryType.BOTTOM]: false,
  [WardrobeCategoryType.DRESS]: false,
  [WardrobeCategoryType.SHOE]: false,
  [WardrobeCategoryType.BAG]: false,
  [WardrobeCategoryType.ACCESSORY]: false,
  [WardrobeCategoryType.OTHERS]: false,
};

const outfitSelector = createStructuredSelector(
  {
    outfitsData: (state: RootState) => state.outfit?.outfitValues ?? [],
    outfitScheduleData: (state: RootState) =>
      state.outfit?.outfitScheduleValues ?? [],
    categorizedWardrobeData: (state: RootState) =>
      state.wardrobe?.categorizedWardrobeValues ?? [],
    categoryType: (state: RootState) => state.wardrobe?.categoryType ?? [],
  },
  createSelector
);

const OutfitPlannerScreen = () => {
  // Provider
  const { handleSuccessResponse, handleErrorResponse } = useToast();

  // Redux
  const {
    outfitsData,
    outfitScheduleData,
    categorizedWardrobeData,
    categoryType,
  } = useSelector(outfitSelector);
  const dispatch = useDispatch();

  // State
  const [selectedClothingItems, setSelectedClothingItems] =
    useState<MixAndMatchType>({} as MixAndMatchType); // Represent the selected item for each category
  const [enableCategorySelection, setEnableCategorySelection] =
    useState<CategorySelectionType>(initialCategorySelectionState);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Show Modal
  const [showEnableModal, setShowEnableModal] = useState<boolean>(false);
  const [showOutfitCanvas, setShowOutfitCanvas] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [outfitToDelete, setOutfitToDelete] = useState<{
    id: string;
    name: string;
    type: "outfit" | "scheduled outfit";
  } | null>(null);

  // Ref
  const pagerRef = useRef<PagerView>(null);

  useEffect(() => {
    Object.values(categoryType).forEach((key) => {
      const categoryKey = key as WardrobeCategoryType;
      setEnableCategorySelection((prev) => ({
        ...prev,
        [categoryKey]: true,
      }));
    });
  }, [categorizedWardrobeData, categoryType]);

  useEffect(() => {
    Object.entries(enableCategorySelection).forEach(([key, item]) => {
      const categoryKey = key as WardrobeCategoryType;

      const firstItem = categorizedWardrobeData[categoryKey]?.[0] ?? undefined;

      if (item) {
        setSelectedClothingItems((prev) => ({
          ...prev,
          [categoryKey]: prev[categoryKey] ?? firstItem,
        }));
      } else {
        setSelectedClothingItems((prev) => ({
          ...prev,
          [categoryKey]: undefined,
        }));
      }
    });
  }, [categorizedWardrobeData, enableCategorySelection]);

  const handleCreateOutfit = (uri: string, selectedItems: MixAndMatchType) => {
    setIsLoading(true);

    const clothingItemIds = Object.values(selectedItems)
      .filter((item) => item && item.id)
      .map((item) => item.id);

    const formData = new FormData();

    clothingItemIds.forEach((id) => {
      formData.append("clothingItemIds", id.toString());
    });

    formData.append("image", {
      uri: uri,
      type: "image/png",
      name: uri.split("/").pop(),
    } as any);

    apiService
      .post(
        API.outfits.create,
        formData,
        {},
        {
          "x-has-image-upload": true,
        }
      )
      .then((response) => {
        if (response.status === 201) {
          dispatch(setOutfit([...outfitsData, response.data.data])); // Clear outfit schedule to force refresh
          handleSuccessResponse("Outfit created successfully!");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleScheduleOutfit = (
    selectedOutfit: OutfitType,
    selectedDate: string
  ) => {
    setIsLoading(true);

    apiService
      .post(
        API.outfitSchedules.create.replace(":outfitId", selectedOutfit.id),
        { scheduleDate: formatDateToYYYYMMDD(selectedDate) }
      )
      .then((response) => {
        if (response.status === 201) {
          dispatch(
            setOutfitSchedule([...outfitScheduleData, response.data.data])
          );
          handleSuccessResponse("Outfit scheduled successfully!");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleEditScheduledOutfit = (
    selectedOutfitId: string,
    outfitScheduleId: string
  ) => {
    setIsLoading(true);
    apiService
      .patch(
        API.outfitSchedules.update
          .replace(":id", outfitScheduleId)
          .replace(":outfitId", selectedOutfitId),
        {}
      )
      .then((response) => {
        if (response.status === 200) {
          const updatedOutfit = outfitsData.filter(
            (item) => item.id === selectedOutfitId
          );
          const outfitSchedule = outfitScheduleData.map((item) =>
            item.id !== outfitScheduleId
              ? item
              : { ...item, outfit: { ...updatedOutfit[0] } }
          );
          dispatch(setOutfitSchedule(outfitSchedule));
          handleSuccessResponse("Outfit deleted successfully!");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleDeleteScheduledOutfit = (outfitScheduleId: string) => {
    setIsLoading(true);
    apiService
      .delete(API.outfitSchedules.delete.replace(":id", outfitScheduleId))
      .then((response) => {
        if (response.status === 200) {
          const outfitSchedule = outfitScheduleData.filter(
            (item) => item.id !== outfitScheduleId
          );
          dispatch(setOutfitSchedule(outfitSchedule));
          handleSuccessResponse("Outfit deleted successfully!");
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const requestDeleteScheduledOutfit = (outfitScheduleId: string) => {
    const scheduleItem = outfitScheduleData.find(
      (item) => item.id === outfitScheduleId
    );
    setOutfitToDelete({
      id: outfitScheduleId,
      name: `Outfit for ${scheduleItem?.scheduleDate || "this date"}`,
      type: "scheduled outfit",
    });
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!outfitToDelete) return;

    if (outfitToDelete.type === "scheduled outfit") {
      handleDeleteScheduledOutfit(outfitToDelete.id);
    }

    // Reset state
    setOutfitToDelete(null);
    setShowDeleteModal(false);
  };

  const handlePageChange = (page: number) => {
    pagerRef.current?.setPage(page);
    setCurrentPage(page);
  };

  if (isLoading) {
    return <LoadingOverlayComponents visible={isLoading} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <PagerView
        ref={pagerRef}
        style={styles.container}
        initialPage={1}
        scrollEnabled={currentPage === 1 ? false : true}
        onPageSelected={(e) => handlePageChange(e.nativeEvent.position)}>
        {/* Page 1 */}
        {/* Outfits Schedule */}
        <ScrollView key={0} showsVerticalScrollIndicator={false}>
          <OutfitScheduleComponents
            onScheduleOutfit={handleScheduleOutfit}
            onEditOutfit={handleEditScheduledOutfit}
            onDeleteOutfit={requestDeleteScheduledOutfit}
          />

          {/* Spacing for bottom tab */}
          <View style={styles.bottomSpacing} />
        </ScrollView>

        {/* Page 2 */}
        {/* Outfits Creation */}
        <View key={1}>
          <OutfitCreationComponents
            enableCategorySelection={enableCategorySelection}
            setEnableCategorySelection={setEnableCategorySelection}
            showEnableModal={showEnableModal}
            setShowEnableModal={setShowEnableModal}
            handlePageChange={handlePageChange}
            setSelectedClothingItems={setSelectedClothingItems}
            setShowOutfitCanvas={setShowOutfitCanvas}
          />
          {selectedClothingItems && (
            <OutfitCanvaComponent
              selectedClothingItems={selectedClothingItems}
              visible={showOutfitCanvas}
              onClose={() => setShowOutfitCanvas(false)}
              onUpdate={handleCreateOutfit}
            />
          )}
        </View>

        {/* Page 3 */}
        {/* Outfit Components */}
        <ScrollView key={2} showsVerticalScrollIndicator={false}>
          <OutfitComponents outfitsData={outfitsData} />
          {/* Spacing for bottom tab */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </PagerView>

      {/* Pagination Dots */}
      <View style={styles.paginationContainer}>
        {[0, 1, 2].map((page) => (
          <TouchableOpacity
            key={page}
            style={[
              styles.paginationDot,
              currentPage === page && styles.paginationDotActive,
            ]}
            onPress={() => {
              handlePageChange(page);
            }}
          />
        ))}
      </View>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        visible={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setOutfitToDelete(null);
        }}
        onConfirmDelete={confirmDelete}
        itemType={
          outfitToDelete?.type === "scheduled outfit" ? "outfit" : "outfit"
        }
        itemName={outfitToDelete?.name}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  bottomSpacing: {
    height: 100,
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
  },
  paginationDot: {
    width: 9,
    height: 9,
    borderRadius: 8,
    backgroundColor: Colors.lightGray,
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: Colors.primary,
  },
});

export default OutfitPlannerScreen;
