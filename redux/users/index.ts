import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../types/UserType";

interface ReduxUsers {
  userValues: User;
}

const initialState: ReduxUsers = {
  userValues: {} as any,
};

const appUserSlice = createSlice({
  name: "appUsers",
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<any>) => {
      state.userValues = action.payload;
    },
  },
});

export const { setUsers } = appUserSlice.actions;
export default appUserSlice.reducer;
