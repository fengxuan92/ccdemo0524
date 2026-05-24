import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { getAllProgress } from '../services/storageService';

const PROGRESS_BARS = [
  { key: 'vocabCount', label: '单词认读', emoji: '📖', color: '#FF6B6B', max: 60 },
  { key: 'phonicsCount', label: '自然拼读', emoji: '🔤', color: '#4ECDC4', max: 26 },
  { key: 'sentencesCount', label: '简单句型', emoji: '💬', color: '#FB923C', max: 22 },
  { key: 'storiesCount', label: '儿歌故事', emoji: '🎵', color: '#A78BFA', max: 6 },
];

export default function ProgressScreen() {
  const [progress, setProgress] = useState({
    stars: 0,
    vocabCount: 0,
    phonicsCount: 0,
    sentencesCount: 0,
    storiesCount: 0,
  });

  useFocusEffect(
    useCallback(() => {
      getAllProgress().then(setProgress);
    }, [])
  );

  const totalPercent = Math.round(
    ((progress.vocabCount + progress.phonicsCount +
      progress.sentencesCount + progress.storiesCount) /
      (60 + 26 + 22 + 6)) * 100
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>🏆 我的进度</Text>
        </View>

        {/* Total Stars */}
        <View style={[styles.starsCard, SHADOWS.medium]}>
          <Text style={styles.starsEmoji}>⭐</Text>
          <Text style={styles.starsCount}>{progress.stars}</Text>
          <Text style={styles.starsLabel}>总星星数</Text>
        </View>

        {/* Overall Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>总体进度</Text>
          <View style={styles.overallBar}>
            <View style={styles.overallFill}>
              <View
                style={[styles.overallInner, { width: `${totalPercent}%` }]}
              />
            </View>
            <Text style={styles.overallText}>{totalPercent}%</Text>
          </View>
        </View>

        {/* Category Progress */}
        <Text style={styles.sectionTitle}>各模块进度</Text>
        {PROGRESS_BARS.map((bar) => {
          const value = progress[bar.key] || 0;
          const percent = Math.round((value / bar.max) * 100);
          return (
            <View key={bar.key} style={[styles.progressCard, SHADOWS.small]}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressEmoji}>{bar.emoji}</Text>
                <Text style={styles.progressLabel}>{bar.label}</Text>
                <Text style={styles.progressValue}>
                  {value}/{bar.max}
                </Text>
              </View>
              <View style={styles.barBg}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${percent}%`,
                      backgroundColor: bar.color,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}

        {/* Encouragement */}
        <View style={styles.encourageCard}>
          <Text style={styles.encourageEmoji}>
            {progress.stars < 5
              ? '🌱'
              : progress.stars < 20
              ? '🌿'
              : progress.stars < 50
              ? '🌳'
              : '🏆'}
          </Text>
          <Text style={styles.encourageText}>
            {progress.stars < 5
              ? '刚开始学习，继续加油哦！'
              : progress.stars < 20
              ? '学得不错，越来越棒了！'
              : progress.stars < 50
              ? '太厉害了，你是英语小达人！'
              : '超级学霸！你是最棒的！'}
          </Text>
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
  title: {
    fontSize: FONTS.title,
    fontWeight: '800',
    color: COLORS.text,
  },
  starsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  starsEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  starsCount: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.accent,
  },
  starsLabel: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    fontWeight: '600',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: FONTS.subheading,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
    paddingHorizontal: 24,
  },
  overallBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  overallFill: {
    flex: 1,
    height: 20,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  overallInner: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 10,
  },
  overallText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
    width: 44,
    textAlign: 'right',
  },
  progressCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 24,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressEmoji: {
    fontSize: 24,
    marginRight: 10,
  },
  progressLabel: {
    flex: 1,
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  progressValue: {
    fontSize: FONTS.caption,
    fontWeight: '700',
    color: COLORS.textLight,
  },
  barBg: {
    height: 10,
    backgroundColor: '#E8E8E8',
    borderRadius: 5,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 5,
  },
  encourageCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 24,
    marginTop: 12,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  encourageEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  encourageText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
});
