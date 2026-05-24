import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { speakWord } from '../services/speechService';

export default function FlashCard({ item, color, onSwipeLeft, onSwipeRight }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: color || COLORS.primary }, SHADOWS.medium]}
      onPress={() => speakWord(item.word)}
      activeOpacity={0.9}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.word}>{item.word}</Text>
      <Text style={styles.chinese}>{item.chinese}</Text>
      <View style={styles.hint}>
        <Text style={styles.hintText}>👆 点击听发音</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 280,
    height: 380,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    alignSelf: 'center',
  },
  emoji: {
    fontSize: 96,
    marginBottom: 20,
  },
  word: {
    fontSize: FONTS.title,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  chinese: {
    fontSize: FONTS.body,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
  hint: {
    position: 'absolute',
    bottom: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  hintText: {
    color: COLORS.white,
    fontSize: FONTS.caption,
    fontWeight: '600',
  },
});
