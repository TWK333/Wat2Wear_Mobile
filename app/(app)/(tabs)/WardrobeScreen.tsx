import { Ionicons } from "@expo/vector-icons";
import mime from "mime";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import IconCancel from "../../../assets/icons/IconCancel";
import IconFilter from "../../../assets/icons/IconFilter";
import IconRightArrow from "../../../assets/icons/IconRightArrow";
import IconSearch from "../../../assets/icons/IconSearch";
import CategoryDetailModal from "../../../components/CategoryDetailComponents";
import FilterModal from "../../../components/FilterModal";
import ImagePickerModal from "../../../components/ImagePickerModal";
import LoadingOverlayComponents from "../../../components/LoadingOverlayComponents";
import { API } from "../../../config/API";
import Colors from "../../../constants/Colors";
import { WardrobeCategoryType } from "../../../constants/Enums";
import Fonts from "../../../constants/Fonts";
import { apiService } from "../../../services/APIService";
import {
  CategorizedWardrobe,
  WardrobeDataType,
} from "../../../types/WardrobeType";
import {
  getCategoryDisplayTitle,
  getCategoryItems,
  sortingCategoryTypes,
} from "../../../util/categoriesMapping";
import handleErrorResponse from "../../../util/handleErrorResponse";
import { useDispatch, useSelector } from "react-redux";
import { setWardrobe } from "../../../redux/wardrobe";
import { createSelector } from "@reduxjs/toolkit";
import { createStructuredSelector } from "reselect";
import { RootState } from "../../../redux";
import { navigation } from "../../../util/navigation";

const wardrobeSelector = createStructuredSelector(
  {
    wardrobeData: (state: RootState) => state.wardrobe?.wardrobeValues ?? [],
  },
  createSelector
);

const WardrobeScreen = () => {
  // Redux
  const dispatch = useDispatch();
  const { wardrobeData } = useSelector(wardrobeSelector);

  // Common State
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Show Modals State
  const [showImagePickerModal, setShowImagePickerModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<{
    id: string[];
    title: string;
    images: string[];
  } | null>(null);

  // Filter State
  const [isNotCategorize, setIsNotCategorize] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedColors, setSelectedColors] = useState<string>("");

  useEffect(() => {
    getWardrobeData();
  }, [isRefreshing]);

  const handleMoreButtonPress = (
    id: string[],
    title: string,
    images: string[]
  ) => {
    setSelectedCategory({ id, title, images });
    setShowCategoryModal(true);
  };

  const handleImageSelected = (imageUri: string[]) => {
    setIsLoading(true);

    const formData = new FormData();

    imageUri.forEach((uri, index) => {
      const mimeType = mime.getType(uri) || "application/octet-stream";

      formData.append("image", {
        uri: uri,
        name: uri.split("/").pop() || `image_${index}`,
        type: mimeType,
      } as any);
    });

    apiService
      .post(
        API.clothingItems.create,
        formData,
        {},
        {
          "x-has-image-upload": true,
        }
      )
      .then(async (response) => {
        if (response.status === 201) {
          // Toast success: "Profile image updated successfully"
          dispatch(setWardrobe([...wardrobeData, ...response.data.data]));
        }
      })
      .catch((error) => {
        setIsRefreshing(true);
        // Can't identify the image
        handleErrorResponse(error);
      })
      .finally(() => {
        setShowImagePickerModal(false);
        setIsLoading(false);
      });
  };

  const getWardrobeData = () => {
    apiService
      .get(API.clothingItems.list)
      .then((response) => {
        if (response.data && response.data.data) {
          dispatch(setWardrobe(response.data.data));
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Compute categorized wardrobe, category types, and color types whenever Redux wardrobeData changes.
  const { categorizedWardrobe, categoryType, colorType } = useMemo(() => {
    const categorized: CategorizedWardrobe = {
      [WardrobeCategoryType.TOP]: [],
      [WardrobeCategoryType.BOTTOM]: [],
      [WardrobeCategoryType.OUTERWEAR]: [],
      [WardrobeCategoryType.DRESS]: [],
      [WardrobeCategoryType.SHOE]: [],
      [WardrobeCategoryType.ACCESSORY]: [],
      [WardrobeCategoryType.BAG]: [],
      [WardrobeCategoryType.OTHERS]: [],
    };

    const categories: WardrobeCategoryType[] = [];
    const colors: string[] = [];

    wardrobeData.forEach((item) => {
      const type = item.type.toLowerCase();
      const category = getCategoryItems(type);

      categorized[category].push(item);

      if (!categories.includes(category)) categories.push(category);
      if (!colors.includes(item.color)) colors.push(item.color);
    });

    return {
      categorizedWardrobe: categorized,
      categoryType: sortingCategoryTypes(categories),
      colorType: colors,
    };
  }, [wardrobeData]);

  /* Filtering Logic */
  // Filtered wardrobe based on search query
  const filteredWardrobe = useMemo(() => {
    if (!searchQuery) return null;

    console.log("Search Query:", searchQuery);
    const searchText = searchQuery.toLowerCase().trim();

    return wardrobeData.filter((item) => {
      return (
        item.name?.toLowerCase().includes(searchText) ||
        item.details?.brand?.toLowerCase().includes(searchText) ||
        item.details?.label?.toLowerCase().includes(searchText)
      );
    });
  }, [searchQuery, wardrobeData]);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    setIsNotCategorize(!!text); // if searching, show uncategorized mode
  };

  // Filtered wardrobe based on selected colors
  const filteredByColor = useMemo(() => {
    if (!selectedColors) return null;

    return isNotCategorize
      ? wardrobeData.filter((item) => item.color === selectedColors)
      : Object.entries(categorizedWardrobe).reduce((acc, [category, items]) => {
          acc[category as WardrobeCategoryType] = items.filter(
            (item) => item.color === selectedColors
          );
          return acc;
        }, {} as CategorizedWardrobe);
  }, [selectedColors, isNotCategorize, wardrobeData, categorizedWardrobe]);

  /* Filter Modal Logic */
  const handleFilter = useCallback(
    (filters: {
      selectedColors: string;
      selectedCategorizeOption: boolean;
    }) => {
      const { selectedColors, selectedCategorizeOption } = filters;

      setSelectedColors(selectedColors);
      setIsNotCategorize(selectedCategorizeOption);
      setShowFilterModal(false);
    },
    []
  );

  /* Rendering Category Logic */
  const renderClothingCategory = useCallback(() => {
    if (isNotCategorize) {
      const dataToRender = searchQuery
        ? filteredWardrobe ?? wardrobeData
        : (filteredByColor as WardrobeDataType[]) ?? wardrobeData;

      return (
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            paddingHorizontal: 32,
            gap: 16,
          }}>
          {dataToRender.map((item) => (
            <TouchableOpacity
              key={`uncategorized-${item.id}`}
              onPress={() => navigation.push.wardrobeDetails(item.id)}
              style={{
                backgroundColor: Colors.white,
                borderRadius: 16,
                padding: 4,
                width: 140,
                height: 140,
              }}>
              <Image
                source={{ uri: item.imageUrl }}
                style={{ width: "100%", height: "100%" }}
              />
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    const dataRender = selectedColors
      ? (filteredByColor as CategorizedWardrobe)
      : categorizedWardrobe;

    return categoryType.map((category) => {
      return (
        dataRender[category].length > 0 && (
          <View key={`category-${category}`} style={styles.categoryContainer}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryTitle}>
                {getCategoryDisplayTitle(category)}
              </Text>
              {dataRender[category].length > 2 && (
                <TouchableOpacity
                  style={styles.moreButton}
                  onPress={() => {
                    handleMoreButtonPress(
                      dataRender[category].map((item) => item.id),
                      getCategoryDisplayTitle(category),
                      dataRender[category].map((item) => item.imageUrl)
                    );
                  }}>
                  <Text style={styles.moreText}>More</Text>
                  <View style={styles.arrowContainer}>
                    <IconRightArrow width={8} height={8} />
                  </View>
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              horizontal
              contentContainerStyle={styles.imagesContainer}
              data={dataRender[category]}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.imageWrapper}
                  onPress={() => navigation.push.wardrobeDetails(item.id)}>
                  <Image
                    source={{ uri: item.imageUrl }}
                    style={styles.clothingImage}
                  />
                </TouchableOpacity>
              )}
            />
          </View>
        )
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isNotCategorize,
    searchQuery,
    filteredWardrobe,
    filteredByColor,
    categorizedWardrobe,
    categoryType,
    selectedColors,
  ]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LoadingOverlayComponents visible={isLoading} />
      {/* Search Bar and Add Button */}
      <View style={styles.topSection}>
        <View style={styles.searchContainer}>
          <IconSearch />
          <TextInput
            style={styles.searchInput}
            placeholder="Search clothes..."
            placeholderTextColor={Colors.neutralGray}
            value={searchQuery}
            onChangeText={(text) => handleSearch(text)}
          />
          {searchQuery && (
            <TouchableOpacity onPress={() => handleSearch("")}>
              <IconCancel width={20} height={20} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Button */}
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilterModal(true)}>
          <IconFilter width={28} height={28} />
        </TouchableOpacity>

        {/* Add Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowImagePickerModal(true)}>
          <Ionicons name="add" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Clothing Categories */}
      <View
        style={[
          styles.categoriesContainer,
          { paddingLeft: isNotCategorize ? 0 : 14 },
        ]}>
        {renderClothingCategory()}
      </View>

      {/* Image Picker Modal */}
      <ImagePickerModal
        visible={showImagePickerModal}
        onClose={() => setShowImagePickerModal(false)}
        onImageSelected={handleImageSelected}
        allowsMultipleSelection={true}
      />

      {/* Category Detail Modal */}
      <CategoryDetailModal
        visible={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        id={selectedCategory?.id || []}
        categoryTitle={selectedCategory?.title || ""}
        images={selectedCategory?.images || []}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        onFilters={handleFilter}
        colorType={colorType}
        selectedCategorizeOption={isNotCategorize}
        selectedColors={selectedColors}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
  },
  topSection: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
  },
  searchContainer: {
    flex: 1,
    height: 45,
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: 32,
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 6,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.primary,
    textAlignVertical: "center",
  },
  filterButton: {
    width: 45,
    height: 45,
    backgroundColor: Colors.white,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  addButton: {
    width: 45,
    height: 45,
    backgroundColor: Colors.dark,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  categoriesContainer: {
    gap: 32,
    paddingBottom: 32,
  },
  categoryContainer: {
    gap: 8,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryTitle: {
    fontSize: 18,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary,
  },
  moreButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginRight: 16,
  },
  moreText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
  },
  arrowContainer: {
    width: 12,
    height: 12,
    borderRadius: 12,
    backgroundColor: Colors.seperatorLine,
    justifyContent: "center",
    alignItems: "center",
  },
  imagesContainer: {
    gap: 8,
  },
  imageWrapper: {
    width: 140,
    height: 140,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: Colors.white,
    padding: 4,
  },
  clothingImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});

export default WardrobeScreen;
