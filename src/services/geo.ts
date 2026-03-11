import * as Location from 'expo-location';

export type Address = {
  city?: string;
  district?: string;
  street?: string;
  name?: string;
  postalCode?: string;
  country?: string;
  region?: string;
};

export type LocationResult = {
  coords: { lat: number; lng: number };
  error?: string;
};



export async function reverseGeocode(lat: number, lng: number): Promise<Address | null> {
  try {
    const res = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
    const a = res?.[0];
    if (!a) return null;

    return {
      city: a.city ?? undefined,
      district: a.district ?? undefined,
      street: a.street ?? undefined,
      name: a.name ?? undefined,
      postalCode: a.postalCode ?? undefined,
      country: a.country ?? undefined,
      region: a.region ?? undefined,
    };
  } catch {
    return null;
  }
}

export async function getLocationOrFallback(): Promise<LocationResult> {
  try {
    const perm = await Location.requestForegroundPermissionsAsync();

    if (perm.status !== 'granted') {
      return {
        coords: { lat: 0, lng: 0 },
        error: 'Permission not granted',
      };
    }

    const last = await Location.getLastKnownPositionAsync();
    if (last?.coords) {
      return {
        coords: { lat: last.coords.latitude, lng: last.coords.longitude },
      };
    }

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    return {
      coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
    };
  } catch (e) {
    return {
      coords: { lat: 0, lng: 0 },
      error: String(e),
    };
  }
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}