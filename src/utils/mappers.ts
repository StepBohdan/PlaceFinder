import type { FavoritePlace, RestaurantCard } from '../types/places';

export function toRestaurantCard(fav: FavoritePlace): RestaurantCard {
  return {
    id: fav.id,
    name: fav.name,
    address: fav.address,
    fullAddress: fav.address,
    rating: fav.rating,
    reviewCount: 0,
    photo: fav.photo ?? null,
    priceLevel: fav.priceLevel ?? null,
    lat: fav.lat ?? null,
    lng: fav.lng ?? null,
    phone: null,
    website: null,
    placeLink: fav.placeLink ?? null,
    types: [],
    timezone: null,
    businessId: null,
    workingHoursState: null,
    description: [],
    raw: {},
  };
}

export function toFavoritePlace(
  place: RestaurantCard | FavoritePlace,
): FavoritePlace {
  return {
    id: place.id,
    name: place.name,
    address: place.address,
    photo: (place.photo as string) ?? null,
    rating: place.rating ?? null,
    lat: place.lat ?? null,
    lng: place.lng ?? null,
    priceLevel: place.priceLevel ?? null,
    placeLink: place.placeLink ?? null,
  };
}
