import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getLocationOrFallback, haversineKm } from '../../services/geo';
import { searchNearbyPlaces } from '../../services/api';
import { loadFavoritePlaces, saveFavoritePlaces } from '../../services/storage';
import { toFavoritePlace } from '../../utils/mappers';
import type { FavoritePlace, RestaurantCard, Filters } from '../../types/places';
import { DEFAULT_FILTERS } from '../../types/places';

type PlacesState = {
  places: RestaurantCard[];
  loading: boolean;
  error: string | null;
  filters: Filters;
  selectedRestaurant: RestaurantCard | null;
  favorites: FavoritePlace[];
};

const initialState: PlacesState = {
  places: [],
  loading: false,
  error: null,
  filters: DEFAULT_FILTERS,
  selectedRestaurant: null,
  favorites: [],
};

export const fetchPlaces = createAsyncThunk(
  'places/fetchPlaces',
  async (filters: Filters, { rejectWithValue }) => {
    try {
      const loc = await getLocationOrFallback();

      const res = await searchNearbyPlaces({
        query: filters.query,
        lat: loc.coords.lat,
        lng: loc.coords.lng,
        limit: 20,
        country: 'pl',
        lang: 'en',
        zoom: filters.radiusKm === 1 ? 15 : filters.radiusKm === 5 ? 13 : 11,
      });

      const filteredByPrice = res.filter((item) => {
        if (filters.priceLevel === 'any') return true;
        return item.priceLevel === filters.priceLevel;
      });

      const withDistance = filteredByPrice.map((item) => {
        if (item.lat == null || item.lng == null) return { ...item, distanceKm: null };
        return {
          ...item,
          distanceKm: haversineKm(loc.coords.lat, loc.coords.lng, item.lat, item.lng),
        };
      });

      return [...withDistance].sort((a, b) => {
        if (filters.sortBy === 'distance') {
          return (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity);
        }
        return (b.rating ?? -1) - (a.rating ?? -1);
      });
    } catch (error) {
      return rejectWithValue(String(error));
    }
  },
);

export const loadFavorites = createAsyncThunk(
  'places/loadFavorites',
  async (_, { rejectWithValue }) => {
    try {
      return await loadFavoritePlaces();
    } catch (error) {
      return rejectWithValue(String(error));
    }
  },
);

export const toggleFavorite = createAsyncThunk(
  'places/toggleFavorite',
  async (input: RestaurantCard | FavoritePlace | string, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { places: PlacesState };
      const current = state.places.favorites;

      const targetId = typeof input === 'string' ? input : input.id;
      if (!targetId) return rejectWithValue('toggleFavorite: missing place.id');

      const source =
        typeof input === 'string'
          ? state.places.places.find((i) => i.id === input) ?? current.find((i) => i.id === input)
          : input;

      const favorite = source ? toFavoritePlace(source) : null;
      const exists = current.some((i) => i.id === targetId);

      const next = exists
        ? current.filter((i) => i.id !== targetId)
        : favorite
          ? [favorite, ...current.filter((i) => i.id !== targetId)]
          : current;

      await saveFavoritePlaces(next);
      return next;
    } catch (error) {
      return rejectWithValue(String(error));
    }
  },
);

const placesSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setPlaces(state, action: PayloadAction<RestaurantCard[]>) {
      state.places = action.payload;
    },
    setFilters(state, action: PayloadAction<Filters>) {
      state.filters = action.payload;
    },
    setSelectedRestaurant(state, action: PayloadAction<RestaurantCard | null>) {
      state.selectedRestaurant = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlaces.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.places = [];
      })
      .addCase(fetchPlaces.fulfilled, (state, action) => {
        state.loading = false;
        state.places = action.payload;
      })
      .addCase(fetchPlaces.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Error';
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        state.error = String(action.payload ?? action.error.message ?? 'toggleFavorite failed');
      });
  },
});

export const { setPlaces, setFilters, setSelectedRestaurant } = placesSlice.actions;

export const selectIsFavorite = (state: { places: PlacesState }, id: string) =>
  state.places.favorites.some((i) => i.id === id);

export default placesSlice.reducer;
