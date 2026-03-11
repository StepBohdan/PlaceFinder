import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ColorPalette } from '../../theme';

export type ActionButton = {
  label: string;
  url: string | null;
};

type Props = {
  buttons: ActionButton[];
  colors: ColorPalette;
};

export function ActionButtons({ buttons, colors: c }: Props) {
  return (
    <View style={styles.row}>
      {buttons.map((btn) => {
        const disabled = !btn.url;
        return (
          <Pressable
            key={btn.label}
            disabled={disabled}
            onPress={() => btn.url && Linking.openURL(btn.url).catch(() => { })}
            style={({ pressed }) => [
              styles.btn,
              {
                backgroundColor: disabled ? c.buttonDisabledBg : c.surfaceElevated,
                borderColor: disabled ? c.buttonDisabledBorder : c.cardBorder,
              },
              pressed && !disabled && { opacity: 0.8, transform: [{ scale: 0.97 }] },
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: disabled ? c.buttonDisabledText : c.textPrimary },
              ]}
            >
              {btn.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
  },
  label: { fontSize: 13, fontWeight: '600' },
});
