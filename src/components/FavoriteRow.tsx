import React from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Heart from '../assets/icons/heart.svg';
import { useColors } from '../theme';
import type { FavoritePlace } from '../types/places';

type SwipeableProps = {
  item: FavoritePlace;
  onPress: (item: FavoritePlace) => void;
  onRemove: (id: string) => void;
};

type FavoriteRowProps = {
  item: FavoritePlace;
  onPress: (item: FavoritePlace) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
};

const SCREEN_WIDTH = Dimensions.get('window').width;
const REMOVE_LIMIT = SCREEN_WIDTH * 0.3;
const DRAG_LOCK_THRESHOLD = 8;

export function FavoriteRowSwipeable({ item, onPress, onRemove }: SwipeableProps) {
  const translateX = useSharedValue(0);
  const rowHeight = useSharedValue(110);
  const rowOpacity = useSharedValue(1);
  const rowMargin = useSharedValue(12);
  const isDragging = useSharedValue(false);
  const c = useColors();
  const [pressDisabled, setPressDisabled] = React.useState(false);

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-10, 10])
    .onUpdate((e) => {
      if (e.translationX < 0) {
        translateX.value = e.translationX;
      }

      const draggingNow = Math.abs(e.translationX) > DRAG_LOCK_THRESHOLD;

      if (draggingNow !== isDragging.value) {
        isDragging.value = draggingNow;
        runOnJS(setPressDisabled)(draggingNow);
      }
    })
    .onEnd((e) => {
      if (e.translationX < -REMOVE_LIMIT) {
        translateX.value = withTiming(-SCREEN_WIDTH, { duration: 250 });
        rowOpacity.value = withTiming(0, { duration: 180 });
        rowHeight.value = withTiming(0, { duration: 180 });
        rowMargin.value = withTiming(0, { duration: 180 }, () => {
          runOnJS(onRemove)(item.id);
        });
      } else {
        translateX.value = withTiming(0, { duration: 150 });
      }
    })
    .onFinalize(() => {
      if (isDragging.value) {
        isDragging.value = false;
        runOnJS(setPressDisabled)(false);
      }
    });

  const outerStyle = useAnimatedStyle(() => ({
    opacity: rowOpacity.value,
    height: rowHeight.value,
    marginBottom: rowMargin.value,
  }));

  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View style={outerStyle}>
      <View style={[swipeableStyles.underlay, { backgroundColor: c.accent }]}>
        <GestureDetector gesture={panGesture}>
          <Animated.View style={slideStyle}>
            <FavoriteRow
              item={item}
              onPress={onPress}
              onRemove={onRemove}
              disabled={pressDisabled}
            />
          </Animated.View>
        </GestureDetector>
      </View>
    </Animated.View>
  );
}

const swipeableStyles = StyleSheet.create({
  underlay: {
    ...StyleSheet.absoluteFillObject,
    maxHeight: 100,
    borderRadius: 20,
  },
});

export const FavoriteRow = React.memo(function FavoriteRow({
  item,
  onPress,
  onRemove,
  disabled = false,
}: FavoriteRowProps) {
  const c = useColors();

  return (
    <Pressable
      disabled={disabled}
      onPress={() => {
        if (!disabled) onPress(item);
      }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: c.surfaceDark, borderColor: c.cardBorder },
        pressed && !disabled && styles.pressed,
      ]}
    >
      <View style={styles.info}>
        <Text style={[styles.name, { color: c.textPrimary }]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.address, { color: c.textSecondary }]} numberOfLines={1}>
          {item.address}
        </Text>
        {item.rating != null && (
          <Text style={[styles.rating, { color: c.ratingStars }]}>
            ★ {item.rating.toFixed(1)}
          </Text>
        )}
      </View>

      <Pressable
        disabled={disabled}
        onPress={() => {
          if (!disabled) onRemove(item.id);
        }}
        hitSlop={8}
        style={styles.removeBtn}
      >
        <Heart width={20} height={20} fill={c.accent} />
      </Pressable>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  pressed: { opacity: 0.85 },
  info: {
    flex: 1,
    gap: 2
  },
  name: {
    fontSize: 16,
    fontWeight: '600'
  },
  address: { fontSize: 13 },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2
  },
  removeBtn: { paddingLeft: 12 },
});
