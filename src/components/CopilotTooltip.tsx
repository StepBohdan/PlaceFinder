import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCopilot } from 'react-native-copilot';
import { useColors } from '../theme';

export function CopilotTooltip() {
  const {
    isFirstStep,
    isLastStep,
    goToNext,
    goToPrev,
    stop,
    currentStep,
    currentStepNumber,
    totalStepsNumber,
  } = useCopilot();
  const c = useColors();

  return (
    <View style={[styles.container, { backgroundColor: c.surfaceElevated, borderColor: c.cardBorder }]}>
      <Text style={[styles.stepCounter, { color: c.tabBarInactive }]}>
        {currentStepNumber} / {totalStepsNumber}
      </Text>
      <Text style={[styles.text, { color: c.textHighlight }]}>{currentStep?.text ?? ''}</Text>

      <View style={styles.actions}>
        {!isFirstStep && (
          <Pressable onPress={goToPrev} style={[styles.btn, { backgroundColor: c.surfaceChip, borderColor: c.chipBorder }]}>
            <Text style={[styles.btnText, { color: c.textSecondary }]}>Back</Text>
          </Pressable>
        )}

        <Pressable onPress={stop} style={styles.btnSkip}>
          <Text style={[styles.btnSkipText, { color: c.textTertiary }]}>Skip</Text>
        </Pressable>

        <Pressable
          onPress={isLastStep ? stop : goToNext}
          style={[styles.btnPrimary, { backgroundColor: c.buttonPrimaryBg }]}
        >
          <Text style={[styles.btnPrimaryText, { color: c.buttonPrimaryText }]}>
            {isLastStep ? 'Done' : 'Next'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1
  },
  stepCounter: {
    fontSize: 12,
    fontWeight: '600'
  },
  text: {
    fontSize: 15,
    lineHeight: 22
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1
  },
  btnText: {
    fontSize: 13,
    fontWeight: '600'
  },
  btnSkip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginLeft: 'auto'
  },
  btnSkipText: {
    fontSize: 13,
    fontWeight: '500'
  },
  btnPrimary: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999
  },
  btnPrimaryText: {
    fontSize: 13,
    fontWeight: '700'
  },
});
