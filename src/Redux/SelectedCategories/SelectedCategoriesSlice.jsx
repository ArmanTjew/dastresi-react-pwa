import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSelectedCategories = createAsyncThunk(
  "SelectedCategories/fetch",
  async () => {
    const res = await fetch("http://localhost:3000/SelectedCategories");
    if (!res.ok) throw new Error("Failed to fetch slider data");
    return res.json();
  }
);

const SelectedCategoriesSlice = createSlice({
  name: "SelectedCategories",
  initialState: {
    SelectedCategories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSelectedCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSelectedCategories.fulfilled, (state, action) => {
        state.SelectedCategories = action.payload;
        state.loading = false;
      })
      .addCase(fetchSelectedCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Server not found";
      });
  },
});

export default SelectedCategoriesSlice.reducer;
