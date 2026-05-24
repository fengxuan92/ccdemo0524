import * as Speech from 'expo-speech';

export const speakWord = (word, options = {}) => {
  Speech.stop();
  Speech.speak(word, {
    language: 'en-US',
    rate: options.rate || 0.75,
    pitch: options.pitch || 1.1,
    ...options,
  });
};

export const speakLetter = (letter) => {
  Speech.stop();
  Speech.speak(letter, {
    language: 'en-US',
    rate: 0.6,
    pitch: 1.2,
  });
};

export const speakSentence = (sentence) => {
  Speech.stop();
  Speech.speak(sentence, {
    language: 'en-US',
    rate: 0.7,
    pitch: 1.0,
  });
};

export const stopSpeaking = () => {
  Speech.stop();
};

export default { speakWord, speakLetter, speakSentence, stopSpeaking };
