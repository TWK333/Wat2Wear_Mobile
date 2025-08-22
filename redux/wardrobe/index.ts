import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WardrobeDataType } from "../../types/WardrobeType";

interface WardrobeState {
  wardrobeValues: WardrobeDataType[];
}

const initialState: WardrobeState = {
  wardrobeValues: [] as WardrobeDataType[],
};

const wardrobeSlice = createSlice({
  name: "appWardrobe",
  initialState,
  reducers: {
    setWardrobe: (state, action: PayloadAction<WardrobeDataType[]>) => {
      state.wardrobeValues = action.payload;
    },
  },
});

export const { setWardrobe } = wardrobeSlice.actions;
export default wardrobeSlice.reducer;
