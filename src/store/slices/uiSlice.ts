import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UiState = {
  isFiltersOpen: boolean;
};

const initialState: UiState = {
  isFiltersOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setIsFiltersOpen(state, action: PayloadAction<boolean>) {
      state.isFiltersOpen = action.payload;
    },
  },
});

export const { setIsFiltersOpen } = uiSlice.actions;
export default uiSlice.reducer;
