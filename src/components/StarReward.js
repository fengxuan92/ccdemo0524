import React, { useEffect, useRef } from 'react';
import { Text, View, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';

export default function StarReward({ visible, count = 1, onComplete }) {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.spring(scale, {
          toValue: 1.5,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 800);
      });
    } else {
      scale.setValue(0);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { transform: [{ scale }] }]}>
        <Text style={styles.star}>⭐</Text>
        <Text style={styles.text}>+{count}</Text>
        <Text style={styles.subtext}>太棒了！</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 100,
  },
  content: {
    backgroundColor: COLORS.white,
    borderRadius: 30,
    padding: 40,
    alignItems: 'center',
    minWidth: 180,
  },
  star: {
    fontSize: 64,
    marginBottom: 12,
  },
  text: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.accent,
  },
  subtext: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    marginTop: 8,
    fontWeight: '600',
  },
});
