import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radius } from '../theme/tokens';

export function GlassCard({
  children,
  style,
  intense = false,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  intense?: boolean;
}) {
  return (
    <View style={[styles.wrapper, style]}>
      <BlurView intensity={intense ? 40 : 25} tint="light" style={StyleSheet.absoluteFill} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    shadowColor: colors.primary,
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  content: {
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
});
