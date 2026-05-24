import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  STARS: '@stars',
  COMPLETED_VOCAB: '@completed_vocab',
  COMPLETED_PHONICS: '@completed_phonics',
  COMPLETED_SENTENCES: '@completed_sentences',
  COMPLETED_STORIES: '@completed_stories',
};

export const getStars = async () => {
  try {
    const stars = await AsyncStorage.getItem(KEYS.STARS);
    return stars ? parseInt(stars, 10) : 0;
  } catch {
    return 0;
  }
};

export const addStars = async (count = 1) => {
  try {
    const current = await getStars();
    const newStars = current + count;
    await AsyncStorage.setItem(KEYS.STARS, newStars.toString());
    return newStars;
  } catch {
    return 0;
  }
};

export const getCompletedItems = async (key) => {
  try {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addCompletedItem = async (key, itemId) => {
  try {
    const items = await getCompletedItems(key);
    if (!items.includes(itemId)) {
      items.push(itemId);
      await AsyncStorage.setItem(key, JSON.stringify(items));
    }
    return items;
  } catch {
    return [];
  }
};

export const getCategoryProgress = async (categoryId) => {
  const completed = await getCompletedItems(KEYS.COMPLETED_VOCAB);
  return {
    completedWords: completed.filter((id) => id.startsWith(categoryId)).length,
    totalStars: await getStars(),
  };
};

export const getPhonicsProgress = async () => {
  const completed = await getCompletedItems(KEYS.COMPLETED_PHONICS);
  return { completedLetters: completed.length, total: 26 };
};

export const getAllProgress = async () => {
  const stars = await getStars();
  const vocabCompleted = await getCompletedItems(KEYS.COMPLETED_VOCAB);
  const phonicsCompleted = await getCompletedItems(KEYS.COMPLETED_PHONICS);
  const sentencesCompleted = await getCompletedItems(KEYS.COMPLETED_SENTENCES);
  const storiesCompleted = await getCompletedItems(KEYS.COMPLETED_STORIES);

  return {
    stars,
    vocabCount: vocabCompleted.length,
    phonicsCount: phonicsCompleted.length,
    sentencesCount: sentencesCompleted.length,
    storiesCount: storiesCompleted.length,
  };
};

export const markVocabComplete = (wordId) =>
  addCompletedItem(KEYS.COMPLETED_VOCAB, wordId);

export const markPhonicsComplete = (letter) =>
  addCompletedItem(KEYS.COMPLETED_PHONICS, letter);

export const markSentenceComplete = (sentenceId) =>
  addCompletedItem(KEYS.COMPLETED_SENTENCES, sentenceId);

export const markStoryComplete = (storyId) =>
  addCompletedItem(KEYS.COMPLETED_STORIES, storyId);

export { KEYS };
