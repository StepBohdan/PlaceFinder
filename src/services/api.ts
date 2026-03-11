import Constants from 'expo-constants';
import type { RestaurantCard } from '../types/places';

export type { RestaurantCard, FavoritePlace } from '../types/places';

type SearchParams = {
  query: string;
  lat: number;
  lng: number;
  limit?: number;
  country?: string;
  lang?: string;
  offset?: number;
  zoom?: number;
};

const extra = (Constants.expoConfig?.extra ?? {}) as {
  RAPIDAPI_KEY?: string;
  RAPIDAPI_HOST?: string;
};

const RAPIDAPI_KEY = (process.env.RAPIDAPI_KEY as string | undefined) ?? extra.RAPIDAPI_KEY;

const RAPIDAPI_HOST =
  (process.env.RAPIDAPI_HOST as string | undefined) ??
  extra.RAPIDAPI_HOST ??
  'maps-data.p.rapidapi.com';

if (!RAPIDAPI_KEY) {
  console.warn('RAPIDAPI_KEY is missing. Check your .env or app.json extra.');
}

const toNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
};

const toStringOrNull = (value: unknown): string | null => {
  if (typeof value === 'string' && value.trim().length > 0) return value.trim();
  return null;
};

const toStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(/[,\n;]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export function normalizeRestaurant(raw: any, index = 0): RestaurantCard {
  const name = toStringOrNull(raw?.name ?? raw?.title ?? raw?.restaurant_name) ?? 'Unknown';
  const fullAddress =
    toStringOrNull(raw?.full_address ?? raw?.address ?? raw?.formatted_address ?? raw?.vicinity) ??
    'No address';
  const address =
    toStringOrNull(raw?.address) ?? fullAddress.split(',').slice(0, 2).join(',').trim();

  const id =
    toStringOrNull(raw?.place_id ?? raw?.id ?? raw?.cid ?? raw?.business_id) ??
    `${name}-${index}`;

  const lat = toNumber(raw?.lat ?? raw?.latitude ?? raw?.location?.lat);
  const lng = toNumber(raw?.lng ?? raw?.longitude ?? raw?.location?.lng);
  const rating = toNumber(raw?.rating ?? raw?.rate ?? raw?.stars);
  const reviewCount = toNumber(raw?.review_count ?? raw?.reviews ?? raw?.total_reviews) ?? 0;
  const description = toStringArray(raw?.description);
  const types = toStringArray(raw?.types);

  return {
    id,
    name,
    address: address || 'No address',
    fullAddress,
    rating,
    reviewCount,
    photo: toStringOrNull(raw?.photos?.[0]?.url ?? raw?.photos?.[0] ?? raw?.image) ?? null,
    priceLevel: toStringOrNull(raw?.price_level),
    lat,
    lng,
    phone: toStringOrNull(raw?.phone_number ?? raw?.phone),
    website: toStringOrNull(raw?.website),
    placeLink: toStringOrNull(raw?.place_link ?? raw?.url),
    types,
    timezone: toStringOrNull(raw?.timezone),
    businessId: toStringOrNull(raw?.business_id),
    workingHoursState: toStringOrNull(
      raw?.state ?? raw?.working_hours?.state ?? raw?.opening_hours?.state,
    ),
    description,
    raw,
  };
}

export async function searchNearbyPlaces(params: SearchParams): Promise<RestaurantCard[]> {
  const {
    query,
    lat,
    lng,
    limit = 5,
    country = 'pl',
    lang = 'en',
    offset = 0,
    zoom = 13,
  } = params;

  if (!RAPIDAPI_KEY) {
    console.warn('API_KEY is missing – returning empty result');
    return [];
  }

  const url =
    `https://maps-data.p.rapidapi.com/searchmaps.php` +
    `?query=${encodeURIComponent(query)}` +
    `&limit=${limit}` +
    `&country=${encodeURIComponent(country)}` +
    `&lang=${encodeURIComponent(lang)}` +
    `&lat=${lat}` +
    `&lng=${lng}` +
    `&offset=${offset}` +
    `&zoom=${zoom}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'x-rapidapi-key': RAPIDAPI_KEY,
      'x-rapidapi-host': RAPIDAPI_HOST,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`RapidAPI error ${res.status}: ${text}`);
  }

  const json = await res.json();
  const items: any[] = Array.isArray(json) ? json : (json?.data ?? json?.results ?? []);

  return items.map((item, index) => normalizeRestaurant(item, index));
}
