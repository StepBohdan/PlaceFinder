import React from 'react';
import { Image, Linking, Pressable, View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Heart from '../assets/icons/heart.svg';
import { useColors } from '../theme';
import { getBestPhoto } from '../utils/photos';
import type { RestaurantCard } from '../types/places';

type Variant = 'auto' | 'restaurant' | 'park' | 'cafe';

type Props = {
  place: RestaurantCard;
  variant?: Variant;
  isFavorite?: boolean;
  onPress?: (place: RestaurantCard) => void;
  onToggleFavorite?: (place: RestaurantCard) => void;
};

function resolveVariant(
  place: RestaurantCard,
  variant: Variant | undefined,
): Exclude<Variant, 'auto'> {
  if (variant && variant !== 'auto') return variant;
  const types = place.types.map((t) => t.toLowerCase());
  if (types.some((t) => t.includes('park') || t.includes('garden'))) return 'park';
  if (types.some((t) => t.includes('cafe') || t.includes('coffee'))) return 'cafe';
  return 'restaurant';
}

export const PlaceCard = React.memo(function PlaceCard({
  place,
  variant = 'auto',
  isFavorite = false,
  onPress,
  onToggleFavorite,
}: Props) {
  const resolved = resolveVariant(place, variant);
  const c = useColors();

  const handlePress = () => {
    if (onPress) {
      onPress(place);
      return;
    }
    if (place.placeLink) {
      Linking.openURL(place.placeLink).catch(() => { });
    }
  };

  const primaryType =
    place.types[0] ??
    (resolved === 'park' ? 'Park' : resolved === 'cafe' ? 'Cafe' : 'Restaurant');

  const photoUrl = getBestPhoto(place);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <LinearGradient
        colors={c.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { borderColor: c.cardBorder }]}
      >
        <View style={[styles.imageWrapper, { backgroundColor: c.imagePlaceholder }]}>
          {photoUrl ? (
            <Image source={{ uri: photoUrl }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={[styles.imagePlaceholderText, { color: c.textTertiary }]}>{primaryType}</Text>
            </View>
          )}

          <View style={[styles.typeBadge, { backgroundColor: c.overlay }]}>
            <Text style={styles.typeText}>{primaryType}</Text>
          </View>

          {onToggleFavorite && (
            <Pressable
              onPress={(e) => {
                e.stopPropagation?.();
                onToggleFavorite(place);
              }}
              hitSlop={8}
              style={({ pressed }) => [styles.heartButton, pressed && styles.heartButtonPressed]}
            >
              <Heart
                width={20}
                height={20}
                fill={isFavorite ? c.accent : c.textWhite}
              />
            </Pressable>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={[styles.name, { color: c.textPrimary }]} numberOfLines={1}>
              {place.name}
            </Text>
            <View style={[styles.ratingPill, { backgroundColor: c.mode === 'dark' ? '#1c202f' : '#f0ead2' }]}>
              <Text style={[styles.ratingText, { color: c.ratingStars }]}>
                {place.rating ? `★ ${place.rating.toFixed(1)}` : 'No rating'}
              </Text>
              {place.reviewCount > 0 && (
                <Text style={[styles.reviewCountText, { color: c.textMuted }]}> · {place.reviewCount} reviews</Text>
              )}
            </View>
          </View>

          <Text style={[styles.address, { color: c.textSecondary }]} numberOfLines={1}>
            {place.fullAddress}
          </Text>

          <View style={styles.metaRow}>
            {place.priceLevel && (
              <>
                <Text style={{ color: c.textTertiary, fontSize: 12 }}>Price</Text>
                <Text style={{ color: c.textHighlight, fontSize: 12, fontWeight: '500' }}>{place.priceLevel}</Text>
                <Text style={{ color: c.tabBarInactive, fontSize: 12, marginHorizontal: 2 }}>•</Text>
              </>
            )}
            {place.workingHoursState && (
              <>
                <Text style={{ color: c.textTertiary, fontSize: 12 }}>Status</Text>
                <Text style={{ color: c.textHighlight, fontSize: 12, fontWeight: '500' }}>{place.workingHoursState}</Text>
              </>
            )}
          </View>

          {place.description.length > 0 && (
            <Text style={[styles.description, { color: c.textSecondary }]} numberOfLines={2}>
              {place.description[0]}
            </Text>
          )}
        </View>
      </LinearGradient>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  pressable: {
    marginHorizontal: 16,
    marginVertical: 8
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }]
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1
  },
  imageWrapper: {
    position: 'relative',
    height: 190
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  imagePlaceholderText: {
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: 'uppercase'
  },
  typeBadge: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  typeText: {
    color: '#f3f4ff',
    fontSize: 12,
    letterSpacing: 0.4,
    textTransform: 'uppercase'
  },
  heartButton: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartButtonPressed: { transform: [{ scale: 0.9 }] },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 4
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600'
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600'
  },
  reviewCountText: { fontSize: 11 },
  address: { fontSize: 13 },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
    flexWrap: 'wrap'
  },
  description: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 18
  },
});
