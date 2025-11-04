import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchBestSelling = createAsyncThunk(
  "BestSelling/fetch",
  async () => {
    const res = await fetch("http://localhost:3000/bestSelling");
    if (!res.ok) throw new Error("Failed to fetch slider data");
    return res.json();
  }
);

const BestSellingSlice = createSlice({
  name: "BestSelling",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBestSelling.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBestSelling.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchBestSelling.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Server not found";
      });
  },
});

export default BestSellingSlice.reducer;
