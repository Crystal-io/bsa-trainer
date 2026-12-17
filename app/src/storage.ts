import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Best } from './types';

const key = (topicId: string) => `bsa:${topicId}`;

export async function getBest(topicId: string): Promise<Best | null> {
  try {
    const raw = await AsyncStorage.getItem(key(topicId));
    return raw ? (JSON.parse(raw) as Best) : null;
  } catch {
    return null;
  }
}

export async function setBestIfBetter(topicId: string, result: Best): Promise<void> {
  const prev = await getBest(topicId);
  if (!prev || result.score > prev.score) {
    await AsyncStorage.setItem(key(topicId), JSON.stringify(result));
  }
}
