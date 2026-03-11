import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FavoritePlace } from '../types/places';

const FAVORITES_KEY = 'favorites';

let cache: FavoritePlace[] = [];
let writeChain: Promise<void> = Promise.resolve();

function isFavoritePlace(x: unknown): x is FavoritePlace {
  return !!x && typeof x === 'object' && typeof (x as any).id === 'string';
}

export async function loadFavoritePlaces(): Promise<FavoritePlace[]> {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    if (!raw) return cache;

    const parsed = JSON.parse(raw);
    const arr = Array.isArray(parsed) ? parsed : [];
    const validated = arr.filter(isFavoritePlace);

    cache = validated;
    return validated;
  } catch {
    return cache;
  }
}

export function getFavoritePlacesFromCache(): FavoritePlace[] {
  return cache;
}

export function saveFavoritePlaces(items: FavoritePlace[]): Promise<void> {
  cache = items;
  writeChain = writeChain.then(async () => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Failed to persist favorites.', e);
    }
  });
  return writeChain;
}

export async function clearFavoritePlaces(): Promise<void> {
  cache = [];
  try {
    await AsyncStorage.removeItem(FAVORITES_KEY);
  } catch {}
}
