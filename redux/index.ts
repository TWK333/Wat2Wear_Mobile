import { configureStore } from "@reduxjs/toolkit";
import enumValues from "./enums";
import userValues from "./users";
import common from "./common";
import wardrobeValues from "./wardrobe";

export const store = configureStore({
  reducer: {
    appEnums: enumValues,
    users: userValues,
    common: common,
    wardrobe: wardrobeValues,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck: false,
    });
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
