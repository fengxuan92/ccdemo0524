import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  Modal, ScrollView,
} from 'react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { phonics } from '../data/phonics';
import LetterButton from '../components/LetterButton';
import StarReward from '../components/StarReward';
import { speakWord } from '../services/speechService';
import { addStars, markPhonicsComplete, getPhonicsProgress } from '../services/storageService';

export default function PhonicsScreen({ navigation }) {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [showReward, setShowReward] = useState(false);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    getPhonicsProgress().then((p) => setCompleted(p.completedLetters));
  }, []);

  const handleLetterPress = (letterData) => {
    setSelectedLetter(letterData);
    markPhonicsComplete(letterData.letter).then(() => {
      setCompleted((prev) => [...new Set([...prev, letterData.letter])]);
      if (completed.length + 1 >= 26) {
        addStars(5).then(() => setShowReward(true));
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← 返回</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🔤 自然拼读</Text>
        <View style={{ width: 60 }} />
      </View>

      <Text style={styles.instruction}>点击字母听发音！</Text>

      <View style={styles.progressBar}>
        <View style={styles.progressFill}>
          <View
            style={[
              styles.progressInner,
              { width: `${(completed.length / 26) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          已学 {completed.length} / 26 个字母
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.letterGrid} showsVerticalScrollIndicator={false}>
        {phonics.map((item, index) => (
          <LetterButton
            key={item.letter}
            letter={item.letter}
            lower={item.lower}
            emojis={item.emojis}
            examples={item.examples}
            index={index}
            onPress={handleLetterPress}
          />
        ))}
      </ScrollView>

      {/* Letter Detail Modal */}
      <Modal
        visible={!!selectedLetter}
        transparent
        animationType="scale"
        onRequestClose={() => setSelectedLetter(null)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, SHADOWS.medium]}>
            {selectedLetter && (
              <>
                <View
                  style={[
                    styles.letterCircle,
                    { backgroundColor: selectedLetter.color },
                  ]}>
                  <Text style={styles.bigLetter}>{selectedLetter.letter}</Text>
                  <Text style={styles.bigLower}>{selectedLetter.lower}</Text>
                </View>

                <Text style={styles.soundLabel}>
                  发音: /{selectedLetter.sound}/
                </Text>

                <View style={styles.examples}>
                  {selectedLetter.examples.map((word, i) => (
                    <TouchableOpacity
                      key={word}
                      style={styles.exampleItem}
                      onPress={() => speakWord(word)}>
                      <Text style={styles.exampleEmoji}>
                        {selectedLetter.emojis[i]}
                      </Text>
                      <Text style={styles.exampleWord}>{word}</Text>
                      <Text style={styles.speakHint}>🔊</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setSelectedLetter(null)}>
                  <Text style={styles.closeBtnText}>知道了！</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

      <StarReward
        visible={showReward}
        count={5}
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
    marginBottom: 16,
    fontWeight: '600',
  },
  progressBar: {
    paddingHorizontal: 24,
    marginBottom: 12,
    alignItems: 'center',
  },
  progressFill: {
    width: '100%',
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressInner: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 6,
  },
  progressText: {
    fontSize: FONTS.caption,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  letterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingBottom: 30,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
    width: 300,
  },
  letterCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bigLetter: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.white,
  },
  bigLower: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    marginTop: -4,
  },
  soundLabel: {
    fontSize: FONTS.heading,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 20,
  },
  examples: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 24,
  },
  exampleItem: {
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 20,
  },
  exampleEmoji: {
    fontSize: 36,
    marginBottom: 6,
  },
  exampleWord: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  speakHint: {
    fontSize: 16,
    marginTop: 4,
  },
  closeBtn: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 20,
  },
  closeBtnText: {
    fontSize: FONTS.body,
    fontWeight: '700',
    color: COLORS.white,
  },
});
