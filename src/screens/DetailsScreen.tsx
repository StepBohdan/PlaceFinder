import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useColors } from '../theme';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectIsFavorite, toggleFavorite } from '../store/slices/placesSlice';
import { extractPhotos } from '../utils/photos';
import { parseWorkingHours } from '../utils/workingHours';
import { HeroGallery } from '../components/details/HeroGallery';
import { WorkingHoursCard } from '../components/details/WorkingHoursCard';
import { ActionButtons } from '../components/details/ActionButtons';
import { MetaCard } from '../components/details/MetaCard';
import type { ActionButton } from '../components/details/ActionButtons';

export default function DetailsScreen() {
  const dispatch = useAppDispatch();
  const place = useAppSelector((s) => s.places.selectedRestaurant);
  const isFav = useAppSelector((s) => (place ? selectIsFavorite(s, place.id) : false));
  const c = useColors();

  if (!place) {
    return (
      <LinearGradient colors={c.backgroundGradient} style={styles.flex}>
        <View style={styles.emptyWrap}>
          <Text style={[styles.emptyTitle, { color: c.textPrimary }]}>No place selected</Text>
          <Text style={[styles.emptySub, { color: c.textMuted }]}>
            Go back and tap on a place to see its details.
          </Text>
        </View>
      </LinearGradient>
    );
  }

  const primaryType = place.types[0] ?? 'Place';
  const schedule = parseWorkingHours(place.raw?.working_hours);

  const allPhotos = extractPhotos(place.raw);
  if (allPhotos.length === 0 && place.photo) {
    allPhotos.push(place.photo);
  }

  const actionButtons: ActionButton[] = [
    { label: 'Call', url: place.phone ? `tel:${place.phone}` : null },
    {
      label: 'Website',
      url: place.website
        ? place.website.startsWith('http')
          ? place.website
          : `https://${place.website}`
        : null,
    },
    { label: 'Map', url: place.placeLink },
  ];

  return (
    <LinearGradient colors={c.backgroundGradient} style={styles.flex}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <HeroGallery
          photos={allPhotos}
          primaryType={primaryType}
          isFavorite={isFav}
          onToggleFavorite={() => dispatch(toggleFavorite(place))}
          colors={c}
          backgroundGradientStart={c.backgroundGradient[0]}
        />


        <View style={styles.body}>
          <Text style={[styles.name, { color: c.textPrimary }]}>{place.name}</Text>


          <View style={styles.ratingRow}>
            {place.rating !== null && (
              <>
                <Text style={[styles.ratingStar, { color: c.ratingStars }]}>★</Text>
                <Text style={[styles.ratingValue, { color: c.textPrimary }]}>
                  {place.rating.toFixed(1)}
                </Text>
              </>
            )}
            {place.reviewCount > 0 && (
              <Text style={[styles.reviewCount, { color: c.textMuted }]}>
                ({place.reviewCount} reviews)
              </Text>
            )}
            {place.priceLevel && (
              <View style={[styles.priceBadge, { backgroundColor: c.surfaceChip }]}>
                <Text style={[styles.priceText, { color: c.textSecondary }]}>
                  {place.priceLevel}
                </Text>
              </View>
            )}
          </View>

          <Text style={[styles.address, { color: c.textSecondary }]}>
            {place.fullAddress}
          </Text>

          <View style={styles.chipsRow}>
            {place.workingHoursState && (
              <View
                style={[
                  styles.chip,
                  { backgroundColor: c.statusOpenBg, borderColor: c.statusOpenBorder },
                ]}
              >
                <Text style={[styles.chipText, { color: c.statusOpenText }]}>
                  {place.workingHoursState}
                </Text>
              </View>
            )}
            {place.distanceKm != null && (
              <View style={[styles.chip, { backgroundColor: c.surfaceChip, borderColor: c.chipBorder }]}>
                <Text style={[styles.chipText, { color: c.textSecondary }]}>
                  {place.distanceKm.toFixed(1)} km
                </Text>
              </View>
            )}
          </View>


          {place.types.length > 1 && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: c.textTertiary }]}>Categories</Text>
              <View style={styles.tagsRow}>
                {place.types.map((t) => (
                  <View key={t} style={[styles.tag, { backgroundColor: c.surfaceChip, borderColor: c.chipBorder }]}>
                    <Text style={[styles.tagText, { color: c.textSecondary }]}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: c.separator }]} />

          {schedule && <WorkingHoursCard schedule={schedule} colors={c} />}


          {place.description.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: c.textTertiary }]}>About</Text>
              <Text style={[styles.sectionBody, { color: c.textSecondary }]}>
                {place.description.join('\n')}
              </Text>
            </View>
          )}

          <ActionButtons buttons={actionButtons} colors={c} />

          <MetaCard place={place} colors={c} />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6
  },
  emptySub: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20
  },
  scroll: { paddingBottom: 48 },
  body: {
    paddingHorizontal: 20,
    paddingTop: 4,
    gap: 14
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.3
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap'
  },
  ratingStar: { fontSize: 18 },
  ratingValue: {
    fontSize: 16,
    fontWeight: '700'
  },
  reviewCount: { fontSize: 13 },
  priceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginLeft: 4
  },
  priceText: {
    fontSize: 12,
    fontWeight: '600'
  },
  address: {
    fontSize: 14,
    lineHeight: 20
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 2
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500'
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1
  },
  tagText: { fontSize: 12 },
  section: { gap: 8 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  sectionBody: {
    fontSize: 14,
    lineHeight: 21
  },
});
