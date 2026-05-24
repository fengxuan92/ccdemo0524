import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { speakLetter } from '../services/speechService';

const LETTER_COLORS = [
  '#FF6B6B', '#4ECDC4', '#FFE66D', '#A78BFA', '#FB923C',
  '#F472B6', '#34D399', '#60A5FA', '#FF6B6B', '#4ECDC4',
  '#FFE66D', '#A78BFA', '#FB923C', '#F472B6', '#34D399',
  '#60A5FA', '#FF6B6B', '#4ECDC4', '#FFE66D', '#A78BFA',
  '#FB923C', '#F472B6', '#34D399', '#60A5FA', '#FF6B6B',
  '#4ECDC4',
];

export default function LetterButton({ letter, lower, emojis, examples, index, onPress }) {
  const color = LETTER_COLORS[index % LETTER_COLORS.length];

  const handlePress = () => {
    speakLetter(letter);
    if (onPress) onPress({ letter, lower, emojis, examples, color });
  };

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }, SHADOWS.small]}
      onPress={handlePress}
      activeOpacity={0.7}>
      <Text style={styles.letter}>{letter}</Text>
      <Text style={styles.lower}>{lower}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 4,
  },
  letter: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
  },
  lower: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
  },
});
