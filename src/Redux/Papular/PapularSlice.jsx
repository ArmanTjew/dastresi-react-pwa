import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchpapular = createAsyncThunk("papular/fetch", async () => {
  const res = await fetch("http://localhost:3000/papular");
  if (!res.ok) throw new Error("Failed to fetch slider data");
  return res.json();
});

const papularSlice = createSlice({
  name: "papular",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchpapular.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchpapular.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchpapular.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? "Server not found";
      });
  },
});

export default papularSlice.reducer;
