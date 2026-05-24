import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, SafeAreaView,
  TouchableOpacity, Dimensions, FlatList,
} from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { categories, vocabulary } from '../data/vocabulary';
import CategoryCard from '../components/CategoryCard';
import FlashCard from '../components/FlashCard';
import StarReward from '../components/StarReward';
import { speakWord, speakSentence } from '../services/speechService';
import { addStars, markVocabComplete } from '../services/storageService';

const { width } = Dimensions.get('window');

export default function VocabularyScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showReward, setShowReward] = useState(false);
  const flatListRef = useRef(null);

  const category = selectedCategory
    ? categories.find((c) => c.id === selectedCategory)
    : null;
  const words = selectedCategory ? vocabulary[selectedCategory] : [];
  const currentWord = words[currentIndex];

  const handleCategoryPress = (catId) => {
    setSelectedCategory(catId);
    setCurrentIndex(0);
    setShowQuiz(false);
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      flatListRef.current?.scrollToIndex({ index: next, animated: true });
    } else {
      markVocabComplete(selectedCategory + '_all').then(() => {
        addStars(3).then(() => setShowReward(true));
      });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prev = currentIndex - 1;
      setCurrentIndex(prev);
      flatListRef.current?.scrollToIndex({ index: prev, animated: true });
    }
  };

  const handleStartQuiz = () => {
    setShowQuiz(true);
  };

  // Quiz: Pick 3 random words, ask to find one
  const getQuizOptions = () => {
    const correct = currentWord;
    const others = words.filter((w) => w.id !== correct.id);
    const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 2);
    return [correct, ...shuffled].sort(() => Math.random() - 0.5);
  };

  const handleQuizAnswer = (word) => {
    if (word.id === currentWord.id) {
      speakSentence('Great job!');
      markVocabComplete(word.id).then(() => {
        addStars(1).then(() => setShowReward(true));
      });
    } else {
      speakSentence('Try again!');
    }
  };

  // Category select view
  if (!selectedCategory) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backBtn}>← 返回</Text>
          </TouchableOpacity>
          <Text style={styles.title}>📖 单词认读</Text>
          <View style={{ width: 60 }} />
        </View>
        <Text style={styles.instruction}>选择一个分类开始学习！</Text>
        <View style={styles.grid}>
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              name={cat.name}
              emoji={cat.emoji}
              color={cat.color}
              onPress={() => handleCategoryPress(cat.id)}
            />
          ))}
        </View>
      </SafeAreaView>
    );
  }

  // Quiz mode
  if (showQuiz) {
    const options = getQuizOptions();
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setShowQuiz(false)}>
            <Text style={styles.backBtn}>← 返回学习</Text>
          </TouchableOpacity>
          <Text style={styles.title}>听音选图</Text>
          <View style={{ width: 60 }} />
        </View>
        <View style={styles.quizContainer}>
          <TouchableOpacity
            style={[styles.listenBtn, { backgroundColor: category.color }]}
            onPress={() => speakWord(currentWord.word)}>
            <Text style={styles.listenEmoji}>🔊</Text>
            <Text style={styles.listenText}>点击听发音</Text>
          </TouchableOpacity>
          <Text style={styles.quizPrompt}>听到的是哪个？</Text>
          <View style={styles.quizOptions}>
            {options.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[styles.quizOption, SHADOWS.medium]}
                onPress={() => handleQuizAnswer(opt)}>
                <Text style={styles.quizEmoji}>{opt.emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <StarReward
          visible={showReward}
          onComplete={() => setShowReward(false)}
        />
      </SafeAreaView>
    );
  }

  // Flashcard mode
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSelectedCategory(null)}>
          <Text style={styles.backBtn}>← 分类</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{category.name}</Text>
        <TouchableOpacity onPress={handleStartQuiz}>
          <Text style={styles.quizBtn}>🎯 测验</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressBar}>
        <Text style={styles.progressText}>
          {currentIndex + 1} / {words.length}
        </Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={words}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        initialScrollIndex={currentIndex}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(idx);
        }}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <FlashCard item={item} color={category.color} />
          </View>
        )}
      />

      <View style={styles.navButtons}>
        <TouchableOpacity
          style={[styles.navBtn, currentIndex === 0 && styles.navBtnDisabled]}
          onPress={handlePrev}
          disabled={currentIndex === 0}>
          <Text style={styles.navBtnText}>← 上一个</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={handleNext}>
          <Text style={styles.navBtnText}>
            {currentIndex < words.length - 1 ? '下一个 →' : '完成 🎉'}
          </Text>
        </TouchableOpacity>
      </View>

      <StarReward
        visible={showReward}
        count={currentIndex === words.length - 1 ? 3 : 1}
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
  quizBtn: {
    fontSize: FONTS.body,
    fontWeight: '700',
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
  progressBar: {
    alignItems: 'center',
    marginBottom: 16,
  },
  progressText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.textLight,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardWrapper: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  navBtn: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 20,
    ...SHADOWS.small,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  quizContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  listenBtn: {
    paddingHorizontal: 40,
    paddingVertical: 24,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 30,
  },
  listenEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  listenText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.white,
  },
  quizPrompt: {
    fontSize: FONTS.heading,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 30,
  },
  quizOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 20,
  },
  quizOption: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quizEmoji: {
    fontSize: 48,
  },
});
