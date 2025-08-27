// redux/notification.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { NotificationType } from "../../types/NotificationType";

interface NotificationState {
  notificationValues: NotificationType[];
}

const initialState: NotificationState = {
  notificationValues: [],
};

const notificationSlice = createSlice({
  name: "appNotification",
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<NotificationType[]>) => {
      state.notificationValues = action.payload;
    },
  },
});

export const { setNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
