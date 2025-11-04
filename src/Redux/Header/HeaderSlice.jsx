// Redux/Header/HeaderSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  brandName: "ثبت نام و ورود",
  isLoggedIn: false,
};

const headerSlice = createSlice({
  name: "header",
  initialState,
  reducers: {
    setBrandName: (state, action) => {
      state.brandName = action.payload;
    },
    setAuthStatus: (state, action) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const { setBrandName, setAuthStatus } = headerSlice.actions;

export default headerSlice.reducer;
