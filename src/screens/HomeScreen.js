import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';
import CategoryCard from '../components/CategoryCard';
import { getStars } from '../services/storageService';

const MODULES = [
  { name: '单词认读', emoji: '📖', color: '#FF6B6B', route: 'Vocabulary' },
  { name: '自然拼读', emoji: '🔤', color: '#4ECDC4', route: 'Phonics' },
  { name: '简单句型', emoji: '💬', color: '#FB923C', route: 'Sentences' },
  { name: '儿歌故事', emoji: '🎵', color: '#A78BFA', route: 'Stories' },
];

export default function HomeScreen({ navigation }) {
  const [stars, setStars] = useState(0);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getStars().then(setStars);
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>🌈 你好，小朋友！</Text>
          <Text style={styles.subtitle}>今天一起来学英语吧！</Text>
        </View>

        <View style={styles.starBar}>
          <Text style={styles.starIcon}>⭐</Text>
          <Text style={styles.starCount}>{stars}</Text>
          <Text style={styles.starLabel}>颗星星</Text>
        </View>

        <Text style={styles.sectionTitle}>选择学习模块</Text>

        <View style={styles.grid}>
          {MODULES.map((mod) => (
            <CategoryCard
              key={mod.route}
              name={mod.name}
              emoji={mod.emoji}
              color={mod.color}
              onPress={() => navigation.navigate(mod.route)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 12,
  },
  greeting: {
    fontSize: FONTS.title,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  starBar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  starIcon: {
    fontSize: 28,
    marginRight: 8,
  },
  starCount: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.accent,
    marginRight: 4,
  },
  starLabel: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: FONTS.heading,
    fontWeight: '700',
    color: COLORS.text,
    paddingHorizontal: 24,
    marginTop: 8,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
});
