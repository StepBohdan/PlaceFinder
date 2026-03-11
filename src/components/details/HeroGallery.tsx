import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Heart from '../../assets/icons/heart.svg';
import type { ColorPalette } from '../../theme';

const { width: SCREEN_W } = Dimensions.get('window');
const HERO_H = SCREEN_W * 0.6;

type Props = {
  photos: string[];
  primaryType: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  colors: ColorPalette;
  backgroundGradientStart: string;
};

export function HeroGallery({
  photos,
  primaryType,
  isFavorite,
  onToggleFavorite,
  colors: c,
  backgroundGradientStart,
}: Props) {
  const hasPhotos = photos.length > 0;

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const onGalleryScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_W);
    setActivePhotoIdx(idx);
  };

  return (
    <View style={[styles.heroWrap, { backgroundColor: c.imagePlaceholder }]}>
      {hasPhotos ? (
        photos.length > 1 ? (
          <FlatList
            data={photos}
            keyExtractor={(_, i) => String(i)}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onGalleryScroll}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.heroImg} />
            )}
          />
        ) : (
          <Image source={{ uri: photos[0] }} style={styles.heroImgSingle} />
        )
      ) : (
        <View style={styles.heroPlaceholder}>
          <Text style={[styles.heroPlaceholderText, { color: c.textTertiary }]}>
            {primaryType}
          </Text>
        </View>
      )}

      <LinearGradient
        colors={['transparent', backgroundGradientStart]}
        style={styles.heroFade}
      />

      {photos.length > 1 && (
        <View style={styles.dotsRow}>
          {photos.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === activePhotoIdx ? '#fff' : 'rgba(255,255,255,0.4)' },
              ]}
            />
          ))}
        </View>
      )}

      <Pressable
        onPress={onToggleFavorite}
        hitSlop={10}
        style={({ pressed }) => [
          styles.favBtn,
          { backgroundColor: c.overlay },
          pressed && { transform: [{ scale: 0.9 }] },
        ]}
      >
        <Heart width={22} height={22} fill={isFavorite ? c.accent : c.textWhite} />
      </Pressable>

      <View style={[styles.typeChip, { backgroundColor: c.overlay }]}>
        <Text style={styles.typeChipText}>{primaryType}</Text>
      </View>

      {photos.length > 1 && (
        <View style={[styles.photoCountBadge, { backgroundColor: c.overlay }]}>
          <Text style={styles.photoCountText}>
            {activePhotoIdx + 1}/{photos.length}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    width: '100%',
    height: HERO_H,
    position: 'relative'
  },
  heroImg: {
    width: SCREEN_W,
    height: HERO_H,
    resizeMode: 'cover'
  },
  heroImgSingle: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  heroPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  heroPlaceholderText: {
    fontSize: 13,
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  heroFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80
  },
  dotsRow: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5
  },
  photoCountBadge: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 12 : 20,
    left: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  photoCountText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600'
  },
  favBtn: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 8 : 16,
    right: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeChip: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  typeChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
