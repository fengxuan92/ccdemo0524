const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const phonics = letters.map((letter) => {
  const data = {
    A: { sound: 'æ', examples: ['apple', 'ant'], emojis: ['🍎', '🐜'] },
    B: { sound: 'b', examples: ['ball', 'bear'], emojis: ['⚽', '🐻'] },
    C: { sound: 'k', examples: ['cat', 'car'], emojis: ['🐱', '🚗'] },
    D: { sound: 'd', examples: ['dog', 'duck'], emojis: ['🐕', '🦆'] },
    E: { sound: 'e', examples: ['egg', 'elephant'], emojis: ['🥚', '🐘'] },
    F: { sound: 'f', examples: ['fish', 'foot'], emojis: ['🐟', '🦶'] },
    G: { sound: 'g', examples: ['goat', 'grape'], emojis: ['🐐', '🍇'] },
    H: { sound: 'h', examples: ['hat', 'hand'], emojis: ['🎩', '✋'] },
    I: { sound: 'ɪ', examples: ['igloo', 'insect'], emojis: ['🏠', '🐛'] },
    J: { sound: 'dʒ', examples: ['juice', 'jump'], emojis: ['🧃', '🦘'] },
    K: { sound: 'k', examples: ['kite', 'king'], emojis: ['🪁', '👑'] },
    L: { sound: 'l', examples: ['lion', 'leaf'], emojis: ['🦁', '🍃'] },
    M: { sound: 'm', examples: ['moon', 'milk'], emojis: ['🌙', '🥛'] },
    N: { sound: 'n', examples: ['nose', 'nest'], emojis: ['👃', '🪺'] },
    O: { sound: 'ɒ', examples: ['orange', 'owl'], emojis: ['🍊', '🦉'] },
    P: { sound: 'p', examples: ['pig', 'pen'], emojis: ['🐷', '🖊️'] },
    Q: { sound: 'kw', examples: ['queen', 'quiet'], emojis: ['👸', '🤫'] },
    R: { sound: 'r', examples: ['rabbit', 'rain'], emojis: ['🐰', '🌧️'] },
    S: { sound: 's', examples: ['sun', 'star'], emojis: ['☀️', '⭐'] },
    T: { sound: 't', examples: ['tree', 'tiger'], emojis: ['🌳', '🐯'] },
    U: { sound: 'ʌ', examples: ['umbrella', 'up'], emojis: ['☂️', '⬆️'] },
    V: { sound: 'v', examples: ['van', 'vest'], emojis: ['🚐', '🦺'] },
    W: { sound: 'w', examples: ['water', 'wolf'], emojis: ['💧', '🐺'] },
    X: { sound: 'ks', examples: ['box', 'fox'], emojis: ['📦', '🦊'] },
    Y: { sound: 'j', examples: ['yellow', 'yo-yo'], emojis: ['🟡', '🪀'] },
    Z: { sound: 'z', examples: ['zebra', 'zoo'], emojis: ['🦓', '🏞️'] },
  };

  return {
    letter,
    lower: letter.toLowerCase(),
    ...data[letter],
  };
});
