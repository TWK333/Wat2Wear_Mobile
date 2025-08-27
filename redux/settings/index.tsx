import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface SettingReduxState {
  enableNotifications: boolean;
}

const initialState: SettingReduxState = {
  enableNotifications: false,
};

const appSettingsSlice = createSlice({
  name: "appSettings",
  initialState,
  reducers: {
    setEnableNotifications: (state, action: PayloadAction<boolean>) => {
      state.enableNotifications = action.payload;
    },
  },
});

export const { setEnableNotifications } = appSettingsSlice.actions;

export default appSettingsSlice.reducer;
