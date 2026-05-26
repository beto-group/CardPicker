const SAVE_FILE_PATH = "CARD PICKER/data/card-deck-state.json";

const createFullDeck = () => {
  const suits = ['♥', '♦', '♣', '♠'];
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const deck = [];
  for (const suit of suits) {
    for (const rank of ranks) {
      deck.push({ suit, rank });
    }
  }
  deck.push({ suit: 'JOKER', rank: 'JOKER', color: '#D32F2F' });
  deck.push({ suit: 'JOKER', rank: 'JOKER', color: '#111' });
  return deck;
};

const shuffle = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const getCardScore = (card) => {
  if (!card) return 0;
  if (card.rank === 'A') return 15;
  if (card.rank === 'K') return 13;
  if (card.rank === 'Q') return 12;
  if (card.rank === 'J') return 11;
  if (card.rank === 'JOKER') return 25;
  return parseInt(card.rank) || 0;
};

async function saveState(dc, state) {
  if (!dc?.app?.vault?.adapter) {
    console.warn("Datacore context not ready for saving state.");
    return;
  }
  try {
    const resolvedPath = dc.resolvePath(SAVE_FILE_PATH);
    const dir = resolvedPath.substring(0, resolvedPath.lastIndexOf("/"));
    if (!(await dc.app.vault.adapter.exists(dir))) {
      await dc.app.vault.adapter.mkdir(dir);
    }
    await dc.app.vault.adapter.write(resolvedPath, JSON.stringify(state, null, 2));
  } catch (error) {
    console.error("Failed to save card deck state:", error);
  }
}

async function loadState(dc) {
  if (!dc?.app?.vault?.adapter) {
    console.warn("Datacore context not ready for loading state.");
    return null;
  }
  try {
    const resolvedPath = dc.resolvePath(SAVE_FILE_PATH);
    if (await dc.app.vault.adapter.exists(resolvedPath)) {
      const stateJSON = await dc.app.vault.adapter.read(resolvedPath);
      if (stateJSON) {
        return JSON.parse(stateJSON);
      }
    }
  } catch (error) {
    console.error("Failed to load or parse card deck state:", error);
  }
  return null;
}

async function updateFileState(dc, deck, drawnCard, history, score) {
  const state = { deck, drawnCard, history, score };
  await saveState(dc, state);
}

return { createFullDeck, shuffle, getCardScore, saveState, loadState, updateFileState };
