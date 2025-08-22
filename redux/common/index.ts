import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CommonState {
  isLogout: boolean;
  location: { longitude: number; latitude: number };
}

const initialState: CommonState = {
  isLogout: false,
  location: { longitude: 0, latitude: 0 },
};

const commonSlice = createSlice({
  name: "appCommon",
  initialState,
  reducers: {
    setLogout: (state, action: PayloadAction<boolean>) => {
      state.isLogout = action.payload;
    },
    setLocation: (
      state,
      action: PayloadAction<{ longitude: number; latitude: number }>
    ) => {
      state.location = action.payload;
    },
  },
});

export const { setLogout, setLocation } = commonSlice.actions;
export default commonSlice.reducer;
