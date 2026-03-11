import React, { useCallback, useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Heart from '../assets/icons/heart.svg';
import { FavoriteRowSwipeable } from '../components/FavoriteRow';
import { useColors } from '../theme';
import { toRestaurantCard } from '../utils/mappers';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  loadFavorites,
  setSelectedRestaurant,
  toggleFavorite,
} from '../store/slices/placesSlice';
import type { FavoritePlace } from '../types/places';

export default function ProfileScreen({ navigation }: { navigation: any }) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((s) => s.places.favorites);
  const places = useAppSelector((s) => s.places.places);
  const c = useColors();

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  const handleRemove = useCallback(
    (id: string) => {
      dispatch(toggleFavorite(id));
    },
    [dispatch],
  );

  const handlePressCard = useCallback(
    (fav: FavoritePlace) => {
      const full = places.find((p) => p.id === fav.id);
      dispatch(setSelectedRestaurant(full ?? toRestaurantCard(fav)));
      navigation.getParent()?.navigate('Details');
    },
    [dispatch, navigation, places],
  );

  const renderItem = useCallback(
    ({ item }: { item: FavoritePlace }) => (
      <FavoriteRowSwipeable item={item} onPress={handlePressCard} onRemove={handleRemove} />
    ),
    [handlePressCard, handleRemove],
  );

  const keyExtractor = useCallback((item: FavoritePlace) => item.id, []);

  return (
    <LinearGradient colors={c.backgroundGradient} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea} edges={[]}>
        {favorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Heart width={48} height={48} fill={c.accent} />
            <Text style={[styles.emptyTitle, { color: c.textPrimary }]}>No favorites yet</Text>
            <Text style={[styles.emptySubtitle, { color: c.textMuted }]}>
              Tap the heart icon on any place card to save it here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: {
    flex: 1,
    paddingHorizontal: 18
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40
  },
  listContent: {
    marginTop: 16,
    paddingBottom: 24
  },
});
