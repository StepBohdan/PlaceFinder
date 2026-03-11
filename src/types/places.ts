

export type RestaurantCard = {
  id: string;
  name: string;
  address: string;
  fullAddress: string;
  rating: number | null;
  reviewCount: number;
  photo: string | null;
  priceLevel: string | null;
  lat: number | null;
  lng: number | null;
  phone: string | null;
  website: string | null;
  placeLink: string | null;
  types: string[];
  timezone: string | null;
  businessId: string | null;
  workingHoursState: string | null;
  description: string[];
  distanceKm?: number | null;
  raw: Record<string, any>;
};

export type FavoritePlace = Pick<
  RestaurantCard,
  'id' | 'name' | 'address' | 'rating' | 'lat' | 'lng' | 'priceLevel' | 'placeLink' | 'photo'
>;


export type SortBy = 'rating' | 'distance';
export type QueryType = 'restaurant' | 'cafe' | 'park';
export type RadiusKm = 1 | 5 | 10;
export type PriceLevelFilter = 'any' | '$' | '$$' | '$$$';

export type Filters = {
  query: QueryType;
  radiusKm: RadiusKm;
  sortBy: SortBy;
  priceLevel: PriceLevelFilter;
};

export const DEFAULT_FILTERS: Filters = {
  query: 'restaurant',
  radiusKm: 5,
  sortBy: 'rating',
  priceLevel: 'any',
};
