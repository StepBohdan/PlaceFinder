import { configureStore } from '@reduxjs/toolkit';
import placesReducer from './slices/placesSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    places: placesReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
