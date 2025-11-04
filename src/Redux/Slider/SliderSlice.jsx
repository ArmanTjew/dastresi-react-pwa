import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSlider = createAsyncThunk("slider/fetch", async () => {
  const res = await fetch("http://localhost:3000/slider");
  if (!res.ok) throw new Error("Failed to fetch slider data");
  return res.json();
});

const sliderSlice = createSlice({
  name: "slider",
  initialState: {
    slider: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlider.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSlider.fulfilled, (state, action) => {
        state.slider = action.payload;
        state.loading = false;
      })
      .addCase(fetchSlider.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Server not found";
      });
  },
});

export default sliderSlice.reducer;
