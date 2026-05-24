import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  ScrollView,
} from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { sentenceTopics, sentences } from '../data/sentences';
import CategoryCard from '../components/CategoryCard';
import StarReward from '../components/StarReward';
import { speakWord, speakSentence } from '../services/speechService';
import { addStars, markSentenceComplete } from '../services/storageService';

export default function SentenceScreen({ navigation }) {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showReward, setShowReward] = useState(false);

  const handleSpeakWord = (word) => {
    speakWord(word, { rate: 0.6 });
  };

  const handleComplete = (sentenceId) => {
    markSentenceComplete(sentenceId).then(() => {
      addStars(1).then(() => setShowReward(true));
    });
  };

  // Topic selection
  if (!selectedTopic) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backBtn}>← 返回</Text>
          </TouchableOpacity>
          <Text style={styles.title}>💬 简单句型</Text>
          <View style={{ width: 60 }} />
        </View>
        <Text style={styles.instruction}>选择一个主题开始学习！</Text>
        <View style={styles.grid}>
          {sentenceTopics.map((topic) => (
            <CategoryCard
              key={topic.id}
              name={topic.name}
              emoji={topic.emoji}
              color={topic.color}
              onPress={() => setSelectedTopic(topic.id)}
            />
          ))}
        </View>
      </SafeAreaView>
    );
  }

  const topic = sentenceTopics.find((t) => t.id === selectedTopic);
  const topicSentences = sentences[selectedTopic];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSelectedTopic(null)}>
          <Text style={styles.backBtn}>← 主题</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{topic.emoji} {topic.name}</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}>
        {topicSentences.map((sentence) => (
          <View
            key={sentence.id}
            style={[styles.sentenceCard, { borderLeftColor: topic.color }, SHADOWS.small]}>
            <Text style={styles.sentenceEmoji}>{sentence.emoji}</Text>

            {/* Sentence text - each word is tappable */}
            <View style={styles.wordsRow}>
              {sentence.text.split(' ').map((word, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.wordBtn, { backgroundColor: topic.color + '20' }]}
                  onPress={() => handleSpeakWord(word.replace(/[^a-zA-Z']/g, ''))}>
                  <Text style={[styles.wordText, { color: topic.color }]}>
                    {word}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.chinese}>{sentence.chinese}</Text>

            <View style={styles.sentenceActions}>
              <TouchableOpacity
                style={[styles.playBtn, { backgroundColor: topic.color }]}
                onPress={() =>
                  speakSentence(sentence.text.replace(/[^a-zA-Z'\s]/g, ''))
                }>
                <Text style={styles.playBtnText}>🔊 朗读整句</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.doneBtn}
                onPress={() => handleComplete(sentence.id)}>
                <Text style={styles.doneBtnText}>⭐ 学会了</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <StarReward
        visible={showReward}
        onComplete={() => setShowReward(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtn: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    fontWeight: '700',
  },
  title: {
    fontSize: FONTS.heading,
    fontWeight: '800',
    color: COLORS.text,
  },
  instruction: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    textAlign: 'center',
    marginVertical: 16,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  listContent: {
    padding: 16,
    paddingBottom: 30,
  },
  sentenceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 6,
  },
  sentenceEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  wordsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  wordBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  wordText: {
    fontSize: 20,
    fontWeight: '700',
  },
  chinese: {
    fontSize: FONTS.body,
    color: COLORS.textLight,
    fontWeight: '600',
    marginBottom: 16,
  },
  sentenceActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  playBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
  },
  playBtnText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.white,
  },
  doneBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: COLORS.accent,
  },
  doneBtnText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
  },
});
