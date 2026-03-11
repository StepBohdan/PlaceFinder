import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Text, StyleSheet, View, FlatList, ActivityIndicator, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { showMessage } from 'react-native-flash-message';
import { CopilotStep, useCopilot, walkthroughable } from 'react-native-copilot';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlaceCard } from '../components/PlaceCard';
import { FiltersSheet } from '../components/FiltersSheet';
import { useColors } from '../theme';
import type { RestaurantCard } from '../types/places';
import type { Filters } from '../types/places';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchPlaces,
  loadFavorites,
  selectIsFavorite,
  setFilters,
  setSelectedRestaurant,
  toggleFavorite,
} from '../store/slices/placesSlice';

const CopilotView = walkthroughable(View);
const COPILOT_KEY = '@copilot_shown';

const PlaceCardRow = React.memo(function PlaceCardRow({
  item,
  onPress,
  onToggleFavorite,
}: {
  item: RestaurantCard;
  onPress: (place: RestaurantCard) => void;
  onToggleFavorite: (place: RestaurantCard) => void;
}) {
  const isFav = useAppSelector((s) => selectIsFavorite(s, item.id));
  return (
    <PlaceCard
      place={item}
      isFavorite={isFav}
      onPress={onPress}
      onToggleFavorite={onToggleFavorite}
    />
  );
});

export default function HomeScreen({ navigation }: { navigation: any }) {
  const dispatch = useAppDispatch();
  const { places, loading, error, filters } = useAppSelector((s) => s.places);
  const [sheetVisible, setSheetVisible] = useState(false);
  const { start, copilotEvents } = useCopilot();
  const tutorialStarted = useRef(false);
  const c = useColors();

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  useEffect(() => {
    if (!loading && places.length === 0) {
      dispatch(fetchPlaces(filters));
    }
  }, [dispatch, filters, loading, places.length]);

  useEffect(() => {
    if (!loading && places.length > 0 && !tutorialStarted.current) {
      tutorialStarted.current = true;
      AsyncStorage.getItem(COPILOT_KEY).then((val) => {
        if (!val) {
          setTimeout(() => start(), 600);
        }
      });
    }
  }, [loading, places.length, start]);

  useEffect(() => {
    const onStop = () => {
      AsyncStorage.setItem(COPILOT_KEY, 'true');
    };
    copilotEvents.on('stop', onStop);
    return () => {
      copilotEvents.off('stop', onStop);
    };
  }, [copilotEvents]);

  const handlePressCard = useCallback(
    (place: RestaurantCard) => {
      showMessage({
        message: `${place.name} info`,
        backgroundColor: c.surfaceDark,
        floating: true,

        duration: 500,
        titleStyle: { fontWeight: 'bold', color: c.textPrimary },
        style: { borderRadius: 20 },
      });
      dispatch(setSelectedRestaurant(place));
      navigation.getParent()?.navigate('Details');
    },
    [dispatch, navigation, c],
  );

  const handleToggleFavorite = useCallback(
    (place: RestaurantCard) => {
      dispatch(toggleFavorite(place));
    },
    [dispatch],
  );

  const handleApplyFilters = useCallback(
    (next: Filters) => {
      dispatch(setFilters(next));
      dispatch(fetchPlaces(next));
    },
    [dispatch],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: RestaurantCard; index: number }) => {
      if (index === 0) {
        return (
          <CopilotStep
            order={2}
            name="card"
            text="Tap any card to see full details — hours, contacts, photos and more."
          >
            <CopilotView style={styles.copilotCardWrap}>
              <PlaceCardRow item={item} onPress={handlePressCard} onToggleFavorite={handleToggleFavorite} />
            </CopilotView>
          </CopilotStep>
        );
      }
      if (index === 1) {
        return (
          <CopilotStep
            order={3}
            name="favorite"
            text="Press the heart icon to save a place to your favorites. You can find them in the Profile tab."
          >
            <CopilotView style={styles.copilotCardWrap}>
              <PlaceCardRow item={item} onPress={handlePressCard} onToggleFavorite={handleToggleFavorite} />
            </CopilotView>
          </CopilotStep>
        );
      }
      return (
        <PlaceCardRow item={item} onPress={handlePressCard} onToggleFavorite={handleToggleFavorite} />
      );
    },
    [handlePressCard, handleToggleFavorite],
  );

  const keyExtractor = useCallback((item: RestaurantCard) => item.id, []);

  return (
    <LinearGradient colors={c.backgroundGradient} style={styles.gradient}>
      <SafeAreaView style={styles.safeArea} edges={[]}>
        <View style={styles.content}>
          <CopilotStep
            order={1}
            name="filters"
            text="Use filters to find exactly what you want — restaurants, cafes, or parks, sorted by distance or rating."
          >
            <CopilotView style={styles.topRow}>
              <Text style={[styles.resultsCount, { color: c.textTertiary }]}>
                {places.length > 0 ? `${places.length} places` : ''}
              </Text>
              <Pressable
                onPress={() => setSheetVisible(true)}
                style={({ pressed }) => [
                  styles.filterBtn,
                  { backgroundColor: c.surfaceChip, borderColor: c.chipBorder },
                  pressed && styles.filterBtnPressed,
                ]}
              >
                <Text style={[styles.filterBtnText, { color: c.textPrimary }]}>Filters</Text>
              </Pressable>
            </CopilotView>
          </CopilotStep>

          {loading ? (
            <View style={styles.center}>
              <ActivityIndicator color={c.loader} size="large" />
              <Text style={{ color: c.textPrimary }}>Loading...</Text>
            </View>
          ) : error ? (
            <View style={styles.center}>
              <Text style={{ color: c.error, fontSize: 13 }}>{error}</Text>
            </View>
          ) : places.length === 0 ? (
            <View style={styles.center}>
              <Text style={{ color: c.textMuted, fontSize: 13 }}>No places found nearby.</Text>
            </View>
          ) : (
            <FlatList
              style={styles.list}
              data={places}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              removeClippedSubviews
              maxToRenderPerBatch={8}
              windowSize={5}
            />
          )}
        </View>
      </SafeAreaView>
      <FiltersSheet
        visible={sheetVisible}
        filters={filters}
        onApply={handleApplyFilters}
        onClose={() => setSheetVisible(false)}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: {
    flex: 1,
    paddingHorizontal: 18
  },
  content: {
    flex: 1,
    marginTop: 16
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultsCount: { fontSize: 13 },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  filterBtnPressed: { opacity: 0.8 },
  filterBtnText: {
    fontSize: 14,
    fontWeight: '600'
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12
  },
  list: {
    flexGrow: 1,
    marginTop: 8,
    alignSelf: 'stretch'
  },
  copilotCardWrap: { flex: 1 },
});
