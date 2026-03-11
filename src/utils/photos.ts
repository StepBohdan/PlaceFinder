import type { RestaurantCard } from '../types/places';


export function extractPhotos(raw: Record<string, any> | undefined): string[] {
  if (!raw) return [];
  const photos = raw.photos;
  if (!Array.isArray(photos)) return [];
  const urls: string[] = [];
  for (const item of photos) {
    if (typeof item === 'string' && item.trim()) {
      urls.push(item.trim());
    } else if (item && typeof item === 'object') {
      const url = item.url ?? item.src ?? item.photo ?? item.link;
      if (typeof url === 'string' && url.trim()) {
        urls.push(url.trim());
      }
    }
  }
  return urls;
}

export function getBestPhoto(place: RestaurantCard): string | null {
  const photos = place.raw?.photos;
  if (!Array.isArray(photos) || photos.length === 0) return null;
  const first = photos[0];
  if (typeof first === 'string' && first.trim()) return first.trim();
  if (first && typeof first === 'object') {
    const url = first.src;
    if (typeof url === 'string' && url.trim()) return url.trim();
  }
  return null;
}
