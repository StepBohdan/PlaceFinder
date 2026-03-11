import React, { useCallback, useEffect, useState } from 'react';
import { Dimensions, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useColors } from '../theme';
import type { Filters, PriceLevelFilter, QueryType, RadiusKm, SortBy } from '../types/places';

const SHEET_HEIGHT = Dimensions.get('window').height * 0.55;

type Props = {
  visible: boolean;
  filters: Filters;
  onApply: (next: Filters) => void;
  onClose: () => void;
};

function ChipRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const c = useColors();

  return (
    <View style={styles.chipGroup}>
      <Text style={[styles.chipGroupLabel, { color: c.textTertiary }]}>{label}</Text>
      <View style={styles.chipRow}>
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <Pressable
              key={opt.value}
              onPress={() => onChange(opt.value)}
              style={[
                styles.chip,
                { backgroundColor: c.surfaceChip, borderColor: c.chipBorder },
                active && { backgroundColor: c.buttonPrimaryBg, borderColor: c.buttonPrimaryBg },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: c.textSecondary },
                  active && { color: c.buttonPrimaryText, fontWeight: '600' },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const queryOptions: { label: string; value: QueryType }[] = [
  { label: 'Restaurant', value: 'restaurant' },
  { label: 'Cafe', value: 'cafe' },
  { label: 'Park', value: 'park' },
];

const radiusOptions: { label: string; value: RadiusKm }[] = [
  { label: '1 km', value: 1 },
  { label: '5 km', value: 5 },
  { label: '10 km', value: 10 },
];

const sortOptions: { label: string; value: SortBy }[] = [
  { label: 'Rating', value: 'rating' },
  { label: 'Distance', value: 'distance' },
];

const priceOptions: { label: string; value: PriceLevelFilter }[] = [
  { label: 'Any', value: 'any' },
  { label: '$', value: '$' },
  { label: '$$', value: '$$' },
  { label: '$$$', value: '$$$' },
];

export function FiltersSheet({ visible, filters, onApply, onClose }: Props) {
  const [localFilters, setLocalFilters] = useState<Filters>(filters);
  const translateY = useSharedValue(SHEET_HEIGHT);
  const backdropOpacity = useSharedValue(0);
  const c = useColors();

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  useEffect(() => {
    if (visible) {
      translateY.value = withTiming(0, { duration: 500 });
      backdropOpacity.value = withTiming(1, { duration: 200 });
    }
  }, [visible, translateY, backdropOpacity]);

  const dismiss = useCallback(() => {
    translateY.value = withTiming(SHEET_HEIGHT, { duration: 250 });
    backdropOpacity.value = withTiming(0, { duration: 200 }, () => {
      runOnJS(onClose)();
    });
  }, [translateY, backdropOpacity, onClose]);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY > 0) {
        translateY.value = e.translationY;
      }
    })
    .onEnd((e) => {
      if (e.translationY > 80 || e.velocityY > 500) {
        translateY.value = withTiming(SHEET_HEIGHT, { duration: 250 });
        backdropOpacity.value = withTiming(0, { duration: 200 }, () => {
          runOnJS(onClose)();
        });
      } else {
        translateY.value = withSpring(0, { damping: 20, stiffness: 200 });
      }
    });

  const sheetAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const update = useCallback(
    <K extends keyof Filters>(key: K, value: Filters[K]) => {
      setLocalFilters((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleApply = useCallback(() => {
    onApply(localFilters);
    dismiss();
  }, [localFilters, onApply, dismiss]);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={dismiss}>
      <View style={styles.modalRoot}>
        <Animated.View style={[styles.backdrop, { backgroundColor: c.backdrop }, backdropAnimatedStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={dismiss} />
        </Animated.View>

        <GestureDetector gesture={panGesture}>
          <Animated.View style={[styles.sheet, { backgroundColor: c.surface }, sheetAnimatedStyle]}>
            <View style={styles.handleRow}>
              <View style={[styles.handle, { backgroundColor: c.sheetHandle }]} />
            </View>

            <View style={styles.container}>
              <Text style={[styles.title, { color: c.textWhite }]}>Filters</Text>

              <ChipRow
                label="Type"
                options={queryOptions}
                value={localFilters.query}
                onChange={(v) => update('query', v)}
              />
              <ChipRow
                label="Radius"
                options={radiusOptions as any}
                value={localFilters.radiusKm as any}
                onChange={(v) => update('radiusKm', Number(v) as RadiusKm)}
              />
              <ChipRow
                label="Sort by"
                options={sortOptions}
                value={localFilters.sortBy}
                onChange={(v) => update('sortBy', v)}
              />
              <ChipRow
                label="Price"
                options={priceOptions}
                value={localFilters.priceLevel}
                onChange={(v) => update('priceLevel', v)}
              />

              <Pressable
                onPress={handleApply}
                style={({ pressed }) => [
                  styles.applyBtn,
                  { backgroundColor: c.buttonPrimaryBg },
                  pressed && styles.applyBtnPressed,
                ]}
              >
                <Text style={[styles.applyBtnText, { color: c.buttonPrimaryText }]}>Apply filters</Text>
              </Pressable>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  backdrop: { ...StyleSheet.absoluteFillObject },
  sheet: {
    height: SHEET_HEIGHT,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24
  },
  handleRow: {
    alignItems: 'center',
    paddingVertical: 10
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2
  },
  container: {
    padding: 20,
    paddingBottom: 32,
    gap: 20
  },
  title: {
    fontSize: 18,
    fontWeight: '700'
  },
  chipGroup: { gap: 8 },
  chipGroupLabel: {
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase'
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500'
  },
  applyBtn: {
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginTop: 4
  },
  applyBtnPressed: { opacity: 0.85 },
  applyBtnText: {
    fontSize: 16,
    fontWeight: '700'
  },
});
