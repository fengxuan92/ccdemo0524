import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

export default function CategoryCard({ name, emoji, color, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: color }, SHADOWS.medium]}
      onPress={onPress}
      activeOpacity={0.7}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '46%',
    aspectRatio: 1,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    padding: 16,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  name: {
    fontSize: FONTS.subheading,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
  },
});
