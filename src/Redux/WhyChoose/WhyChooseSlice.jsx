import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchWhyChoose = createAsyncThunk("WhyChoose/fetch", async () => {
  const res = await fetch("http://localhost:3000/whyChoose");
  if (!res.ok) throw new Error("Failed to fetch slider data");
  return res.json();
});

const WhyChooseSlice = createSlice({
  name: "WhyChoose",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWhyChoose.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWhyChoose.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchWhyChoose.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Server not found";
      });
  },
});

export default WhyChooseSlice.reducer;
