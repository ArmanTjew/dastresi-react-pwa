import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchDailyDiscount = createAsyncThunk(
  "dailyDiscount/fetch",
  async () => {
    const res = await fetch("http://localhost:3000/dailyDiscount");
    if (!res.ok) throw new Error("Failed to fetch dailyDiscount data");
    return res.json();
  }
);

const DailyDiscountSlice = createSlice({
  name: "DailyDiscountSlice",
  initialState: {
    DailyDiscount: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDailyDiscount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDailyDiscount.fulfilled, (state, action) => {
        state.DailyDiscount = action.payload;
        state.loading = false;
      })
      .addCase(fetchDailyDiscount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Server not found";
      });
  },
});

export default DailyDiscountSlice.reducer;
