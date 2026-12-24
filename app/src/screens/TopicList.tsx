import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { quizData } from '../data/questions';
import { questionsLabel } from '../plural';
import { getBest } from '../storage';
import type { Best } from '../types';

interface Props {
  onPick: (topicId: string) => void;
}

export default function TopicList({ onPick }: Props) {
  const [bests, setBests] = useState<Record<string, Best | null>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const entries = await Promise.all(
        quizData.topics.map(async t => [t.id, await getBest(t.id)] as const),
      );
      if (!cancelled) setBests(Object.fromEntries(entries));
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ScrollView contentContainerStyle={st.list}>
      {quizData.topics.map(t => {
        const best = bests[t.id];
        const label = best ? `Лучший результат: ${best.score}/${best.total}` : 'Ещё не пройдено';
        return (
          <TouchableOpacity key={t.id} style={st.card} onPress={() => onPick(t.id)}>
            <Text style={st.name}>{t.name}</Text>
            <Text style={st.meta}>{questionsLabel(t.questions.length)}</Text>
            <Text style={st.progress}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: '#eef3f2', borderRadius: 14, padding: 18, gap: 4 },
  name: { fontSize: 19, fontWeight: '700', color: '#102026' },
  meta: { fontSize: 14, color: '#4a5e63' },
  progress: { marginTop: 6, fontSize: 14, fontWeight: '600', color: '#102026' },
});
