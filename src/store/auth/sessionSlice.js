import { createSlice } from "@reduxjs/toolkit";

export const sessionSlice = createSlice({
  name: "auth/session",
  initialState: {
    token: "",
    signedIn: false,
    profile_data: "",
  },
  reducers: {
    onSignInSuccess: (state, action) => {
      state.signedIn = true;
      state.token = action.payload;
    },
    onSignOutSuccess: (state) => {
      state.signedIn = false;
      state.token = "";
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setschoolprofile: (state, action) => {
      state.profile_data = action.payload;
    },
  },
});

export const { onSignInSuccess, onSignOutSuccess, setToken, setschoolprofile } =
  sessionSlice.actions;

export default sessionSlice.reducer;
