import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WardrobeCategoryType } from "../../constants/Enums";
import {
  CategorizedWardrobe,
  WardrobeDataType,
} from "../../types/WardrobeType";
import {
  getCategoryItems,
  sortingCategoryTypes,
} from "../../util/categoriesMapping";

interface WardrobeState {
  wardrobeValues: WardrobeDataType[];
  categorizedWardrobeValues: CategorizedWardrobe;
  categoryType: WardrobeCategoryType[];
  colorType: string[];
}

// Helper function to calculate categorized wardrobe data
const calculateCategorizedData = (wardrobeData: WardrobeDataType[]) => {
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
};

const initialState: WardrobeState = {
  wardrobeValues: [] as WardrobeDataType[],
  categorizedWardrobeValues: {} as CategorizedWardrobe,
  categoryType: [] as WardrobeCategoryType[],
  colorType: [] as string[],
};

const wardrobeSlice = createSlice({
  name: "appWardrobe",
  initialState,
  reducers: {
    setWardrobe: (state, action: PayloadAction<WardrobeDataType[]>) => {
      state.wardrobeValues = action.payload;

      // Automatically calculate categorized data, category types, and color types
      if (action.payload.length > 0) {
        const { categorizedWardrobe, categoryType, colorType } =
          calculateCategorizedData(action.payload);
        state.categorizedWardrobeValues = categorizedWardrobe;
        state.categoryType = categoryType;
        state.colorType = colorType;
      } else {
        // Reset to empty state if no wardrobe data
        state.categorizedWardrobeValues = {} as CategorizedWardrobe;
        state.categoryType = [];
        state.colorType = [];
      }
    },
  },
});

export const { setWardrobe } = wardrobeSlice.actions;
export default wardrobeSlice.reducer;
