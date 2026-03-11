import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ColorPalette } from '../../theme';
import type { RestaurantCard } from '../../types/places';

type Props = {
  place: RestaurantCard;
  colors: ColorPalette;
};

export function MetaCard({ place, colors: c }: Props) {
  const rows: { label: string; value: string; onPress?: () => void; color?: string }[] = [];

  if (place.phone) {
    rows.push({
      label: 'Phone',
      value: place.phone,
      color: c.accent,
      onPress: () => Linking.openURL(`tel:${place.phone}`).catch(() => { }),
    });
  }

  if (place.website) {
    rows.push({
      label: 'Website',
      value: place.website.replace(/^https?:\/\//, ''),
      color: c.accent,
      onPress: () => {
        const url = place.website!.startsWith('http') ? place.website! : `https://${place.website}`;
        Linking.openURL(url).catch(() => { });
      },
    });
  }

  if (place.timezone) {
    rows.push({ label: 'Timezone', value: place.timezone });
  }

  if (place.lat != null && place.lng != null) {
    rows.push({
      label: 'Coordinates',
      value: `${place.lat.toFixed(4)}, ${place.lng.toFixed(4)}`,
    });
  }

  if (place.businessId) {
    rows.push({ label: 'Business ID', value: place.businessId, color: c.textMuted });
  }

  if (rows.length === 0) return null;

  return (
    <View style={[styles.card, { backgroundColor: c.surfaceElevated, borderColor: c.cardBorder }]}>
      <Text style={[styles.title, { color: c.textTertiary }]}>Contact & Info</Text>

      {rows.map((row, idx) => {
        const Wrapper = row.onPress ? Pressable : View;
        return (
          <React.Fragment key={row.label}>
            {idx > 0 && <View style={[styles.divider, { backgroundColor: c.separator }]} />}
            <Wrapper style={styles.row} onPress={row.onPress}>
              <Text style={[styles.label, { color: c.textMuted }]}>{row.label}</Text>
              <Text
                style={[styles.value, { color: row.color ?? c.textPrimary }]}
                numberOfLines={1}
              >
                {row.value}
              </Text>
            </Wrapper>
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginTop: 4
  },
  title: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  label: { fontSize: 13 },
  value: {
    fontSize: 13,
    fontWeight: '500',
    flexShrink: 1,
    textAlign: 'right'
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 12
  },
});
