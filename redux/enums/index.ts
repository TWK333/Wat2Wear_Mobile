import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ReduxEnums {
  enumValues: any;
}

const initialState: ReduxEnums = {
  enumValues: {} as any,
};

const appEnumsSlice = createSlice({
  name: "appEnums",
  initialState,
  reducers: {
    setAppEnums: (state, action: PayloadAction<any>) => {
      state.enumValues = action.payload;
    },
  },
});

export const { setAppEnums } = appEnumsSlice.actions;
export default appEnumsSlice.reducer;
