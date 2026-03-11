import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { ColorPalette } from '../../theme';
import type { ScheduleEntry } from '../../utils/workingHours';

type Props = {
  schedule: ScheduleEntry[];
  colors: ColorPalette;
};

export function WorkingHoursCard({ schedule, colors: c }: Props) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionLabel, { color: c.textTertiary }]}>Working hours</Text>
      <View style={[styles.card, { backgroundColor: c.surfaceElevated, borderColor: c.cardBorder }]}>
        {schedule.map((entry, idx) => (
          <React.Fragment key={entry.day}>
            {idx > 0 && <View style={[styles.divider, { backgroundColor: c.separator }]} />}
            <View style={styles.row}>
              <Text
                style={[
                  styles.day,
                  { color: entry.isToday ? c.accent : c.textMuted },
                  entry.isToday && styles.dayBold,
                ]}
              >
                {entry.short}
              </Text>
              <Text
                style={[
                  styles.hours,
                  { color: entry.isToday ? c.textPrimary : c.textSecondary },
                  entry.isToday && styles.hoursBold,
                ]}
              >
                {entry.hours}
              </Text>
              {entry.isToday && (
                <View style={[styles.todayDot, { backgroundColor: c.accent }]} />
              )}
            </View>
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 8 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 16
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10
  },
  day: {
    width: 42,
    fontSize: 13
  },
  dayBold: { fontWeight: '700' },
  hours: {
    flex: 1,
    fontSize: 13,
    textAlign: 'right'
  },
  hoursBold: { fontWeight: '600' },
  divider: { height: StyleSheet.hairlineWidth },
  todayDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: 8
  },
});
