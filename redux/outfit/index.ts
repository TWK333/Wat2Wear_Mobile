import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OutfitScheduleType, OutfitType } from "../../types/OutfitType";

interface OutfitState {
  outfitValues: OutfitType[];
  outfitScheduleValues: OutfitScheduleType[];
}

const initialState: OutfitState = {
  outfitValues: [] as OutfitType[],
  outfitScheduleValues: [] as OutfitScheduleType[],
};

const outfitSlice = createSlice({
  name: "appOutfit",
  initialState,
  reducers: {
    setOutfit: (state, action: PayloadAction<OutfitType[]>) => {
      state.outfitValues = action.payload;
    },
    setOutfitSchedule: (state, action: PayloadAction<OutfitScheduleType[]>) => {
      state.outfitScheduleValues = action.payload;
    },
  },
});

export const { setOutfit, setOutfitSchedule } = outfitSlice.actions;
export default outfitSlice.reducer;
