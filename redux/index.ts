import { configureStore } from "@reduxjs/toolkit";
import enumSliceReducer from "./enums";
import userSliceReducer from "./users";
import commonSliceReducer from "./common";
import wardrobeSliceReducer from "./wardrobe";
import outfitSliceReducer from "./outfit";
import notificationSliceReducer from "./notifications";
import settingsSliceReducer from "./settings";

export const store = configureStore({
  reducer: {
    appEnums: enumSliceReducer,
    users: userSliceReducer,
    common: commonSliceReducer,
    wardrobe: wardrobeSliceReducer,
    outfit: outfitSliceReducer,
    notifications: notificationSliceReducer,
    settings: settingsSliceReducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck: false,
    });
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
