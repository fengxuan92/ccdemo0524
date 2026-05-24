import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  ScrollView, Dimensions, FlatList,
} from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { stories } from '../data/stories';
import StarReward from '../components/StarReward';
import { speakSentence, stopSpeaking } from '../services/speechService';
import { addStars, markStoryComplete } from '../services/storageService';

const { width } = Dimensions.get('window');

export default function StoryScreen({ navigation }) {
  const [selectedStory, setSelectedStory] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const flatListRef = useRef(null);

  const handleStoryPress = (story) => {
    setSelectedStory(story);
    setCurrentPage(0);
    stopSpeaking();
  };

  const handlePageChange = (idx) => {
    setCurrentPage(idx);
    stopSpeaking();
  };

  const handleReadPage = (text) => {
    speakSentence(text);
  };

  const handleComplete = () => {
    if (selectedStory) {
      markStoryComplete(selectedStory.id).then(() => {
        addStars(3).then(() => setShowReward(true));
      });
    }
  };

  // Story list
  if (!selectedStory) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backBtn}>← 返回</Text>
          </TouchableOpacity>
          <Text style={styles.title}>🎵 儿歌故事</Text>
          <View style={{ width: 60 }} />
        </View>
        <Text style={styles.instruction}>选一首喜欢的儿歌吧！</Text>
        <ScrollView
          contentContainerStyle={styles.storyList}
          showsVerticalScrollIndicator={false}>
          {stories.map((story) => (
            <TouchableOpacity
              key={story.id}
              style={[styles.storyCard, { backgroundColor: story.color }, SHADOWS.medium]}
              onPress={() => handleStoryPress(story)}
              activeOpacity={0.7}>
              <Text style={styles.storyEmoji}>{story.emoji}</Text>
              <View style={styles.storyInfo}>
                <Text style={styles.storyTitle}>{story.title}</Text>
                <Text style={styles.storyChinese}>{story.chinese}</Text>
              </View>
              <Text style={styles.storyArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Story reader
  const pages = selectedStory.pages;
  const isLastPage = currentPage === pages.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { stopSpeaking(); setSelectedStory(null); }}>
          <Text style={styles.backBtn}>← 列表</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{selectedStory.emoji}</Text>
        <TouchableOpacity onPress={() => handleReadPage(pages[currentPage].text)}>
          <Text style={styles.readBtn}>🔊 朗读</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressBar}>
        {pages.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === currentPage && [styles.activeDot, { backgroundColor: selectedStory.color }],
              i < currentPage && [styles.pastDot, { backgroundColor: selectedStory.color }],
            ]}
          />
        ))}
      </View>

      <FlatList
        ref={flatListRef}
        data={pages}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => i.toString()}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          handlePageChange(idx);
        }}
        renderItem={({ item }) => (
          <View style={[styles.pageWrapper, { width }]}>
            <View style={[styles.pageCard, { backgroundColor: selectedStory.color + '30' }]}>
              <Text style={styles.pageEmoji}>{item.emoji}</Text>
              <Text style={[styles.pageText, { color: selectedStory.color }]}>
                {item.text}
              </Text>
            </View>
          </View>
        )}
      />

      <View style={styles.pageNav}>
        <TouchableOpacity
          style={[styles.pageBtn, currentPage === 0 && styles.pageBtnDisabled]}
          onPress={() => {
            if (currentPage > 0) {
              const prev = currentPage - 1;
              setCurrentPage(prev);
              flatListRef.current?.scrollToIndex({ index: prev, animated: true });
            }
          }}
          disabled={currentPage === 0}>
          <Text style={styles.pageBtnText}>← 上一页</Text>
        </TouchableOpacity>

        <Text style={styles.pageIndicator}>
          {currentPage + 1} / {pages.length}
        </Text>

        {isLastPage ? (
          <TouchableOpacity style={styles.completeBtn} onPress={handleComplete}>
            <Text style={styles.completeBtnText}>⭐ 完成</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.pageBtn}
            onPress={() => {
              const next = currentPage + 1;
              setCurrentPage(next);
              flatListRef.current?.scrollToIndex({ index: next, animated: true });
            }}>
            <Text style={styles.pageBtnText}>下一页 →</Text>
          </TouchableOpacity>
        )}
      </View>

      <StarReward
        visible={showReward}
        count={3}
        onComplete={() => {
          setShowReward(false);
          setSelectedStory(null);
        }}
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
  readBtn: {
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
  storyList: {
    padding: 16,
    paddingBottom: 30,
  },
  storyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
  },
  storyEmoji: {
    fontSize: 48,
    marginRight: 16,
  },
  storyInfo: {
    flex: 1,
  },
  storyTitle: {
    fontSize: FONTS.body,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 4,
  },
  storyChinese: {
    fontSize: FONTS.caption,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
  storyArrow: {
    fontSize: 24,
    color: COLORS.white,
    fontWeight: '700',
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
  },
  activeDot: {
    width: 24,
  },
  pastDot: {
    opacity: 0.5,
  },
  pageWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  pageCard: {
    borderRadius: 30,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
    width: '100%',
  },
  pageEmoji: {
    fontSize: 80,
    marginBottom: 24,
  },
  pageText: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 40,
  },
  pageNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  pageBtn: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    ...SHADOWS.small,
  },
  pageBtnDisabled: {
    opacity: 0.4,
  },
  pageBtnText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  pageIndicator: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.textLight,
  },
  completeBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  completeBtnText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
  },
});
