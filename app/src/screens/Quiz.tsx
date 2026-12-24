import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { quizData } from '../data/questions';
import { shuffle } from '../shuffle';
import { setBestIfBetter } from '../storage';

interface Props {
  topicId: string;
  onBack: () => void;
}

interface LogEntry {
  q: string;
  options: string[];
  correct: number;
  chosen: number;
  why?: string;
}

export default function Quiz({ topicId, onBack }: Props) {
  const topic = quizData.topics.find(t => t.id === topicId)!;
  const [order] = useState(() => shuffle(topic.questions.map((_, i) => i)));
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const q = topic.questions[order[i]];
  const optOrder = useMemo(() => shuffle(q.options.map((_, idx) => idx)), [i]);

  function answer(oi: number) {
    if (chosen !== null) return;
    setChosen(oi);
    const isRight = oi === q.correct;
    if (isRight) setScore(s => s + 1);
    setLog(l => [...l, { q: q.q, options: q.options, correct: q.correct, chosen: oi, why: q.why }]);
  }

  function next() {
    if (i + 1 < order.length) {
      setI(i + 1);
      setChosen(null);
    } else {
      setBestIfBetter(topicId, { score, total: order.length }).catch(() => {});
      setDone(true);
    }
  }

  function retry() {
    setI(0);
    setScore(0);
    setLog([]);
    setChosen(null);
    setDone(false);
  }

  if (done) {
    const wrong = log.filter(l => l.chosen !== l.correct);
    return (
      <ScrollView contentContainerStyle={st.resultWrap}>
        <Text style={st.topicName}>{topic.name}</Text>
        <Text style={st.bigScore}>
          {score} / {order.length}
        </Text>
        <Text style={st.meta}>
          {wrong.length === 0 ? 'Все ответы верные.' : `${wrong.length} из ${order.length} — повторить.`}
        </Text>
        <View style={st.actsRow}>
          <TouchableOpacity style={st.btn} onPress={retry}>
            <Text style={st.btnTxt}>Пройти ещё раз</Text>
          </TouchableOpacity>
          <TouchableOpacity style={st.ghostBtn} onPress={onBack}>
            <Text style={st.ghostTxt}>К темам</Text>
          </TouchableOpacity>
        </View>
        {wrong.map((w, idx) => (
          <View key={idx} style={st.reviewCard}>
            <Text style={st.reviewQ}>{w.q}</Text>
            <Text style={st.reviewWrong}>Ваш ответ: {w.options[w.chosen]}</Text>
            <Text style={st.reviewRight}>Верный ответ: {w.options[w.correct]}</Text>
            {w.why ? <Text style={st.why}>{w.why}</Text> : null}
          </View>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <TouchableOpacity onPress={onBack}>
        <Text style={st.back}>← Выбрать другую тему</Text>
      </TouchableOpacity>
      <View style={st.card}>
        <Text style={st.qnum}>
          Вопрос {i + 1} из {order.length} · {topic.name}
        </Text>
        <Text style={st.qtext}>{q.q}</Text>
        {optOrder.map(oi => {
          const isAnswered = chosen !== null;
          const isCorrect = oi === q.correct;
          const isChosen = oi === chosen;
          return (
            <TouchableOpacity
              key={oi}
              disabled={isAnswered}
              onPress={() => answer(oi)}
              style={[
                st.opt,
                isAnswered && isCorrect ? st.optCorrect : null,
                isAnswered && isChosen && !isCorrect ? st.optWrong : null,
              ]}
            >
              <Text style={st.optTxt}>{q.options[oi]}</Text>
            </TouchableOpacity>
          );
        })}
        {chosen !== null && q.why ? <Text style={st.why}>{q.why}</Text> : null}
        <View style={st.actsRow}>
          <Text style={st.feedback}>
            {chosen === null ? '' : chosen === q.correct ? 'Верно.' : 'Неверно.'}
          </Text>
          <TouchableOpacity style={[st.btn, chosen === null && st.btnDisabled]} disabled={chosen === null} onPress={next}>
            <Text style={st.btnTxt}>Дальше</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16 },
  back: { color: '#102026', marginBottom: 16 },
  card: { backgroundColor: '#eef3f2', borderRadius: 14, padding: 18 },
  qnum: { fontSize: 14, color: '#4a5e63', marginBottom: 8 },
  qtext: { fontSize: 19, fontWeight: '700', color: '#102026', marginBottom: 18 },
  opt: {
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#d8dedd',
    backgroundColor: '#fdfaf4',
  },
  optTxt: { color: '#102026' },
  optCorrect: { borderColor: '#2f7d5c', backgroundColor: '#e4f3eb' },
  optWrong: { borderColor: '#b3433a', backgroundColor: '#fbe9e7' },
  why: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderLeftWidth: 3,
    borderLeftColor: '#85ced1',
    backgroundColor: '#fdfaf4',
    fontSize: 15,
    lineHeight: 22,
    color: '#102026',
  },
  actsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, gap: 12 },
  feedback: { fontSize: 14, color: '#4a5e63' },
  btn: { minHeight: 44, paddingHorizontal: 20, borderRadius: 10, backgroundColor: '#102026', justifyContent: 'center' },
  btnDisabled: { opacity: 0.4 },
  btnTxt: { color: '#fff', fontWeight: '600' },
  ghostBtn: { minHeight: 44, paddingHorizontal: 16, borderRadius: 10, borderWidth: 1.5, borderColor: '#102026', justifyContent: 'center' },
  ghostTxt: { color: '#102026', fontWeight: '600' },
  resultWrap: { padding: 16, alignItems: 'center' },
  topicName: { fontSize: 14, color: '#4a5e63' },
  bigScore: { fontSize: 40, fontWeight: '800', color: '#102026', marginVertical: 8 },
  meta: { fontSize: 14, color: '#4a5e63', marginBottom: 16 },
  reviewCard: { alignSelf: 'stretch', backgroundColor: '#eef3f2', borderRadius: 10, padding: 14, marginTop: 14 },
  reviewQ: { fontWeight: '700', color: '#102026', marginBottom: 6 },
  reviewWrong: { color: '#b3433a' },
  reviewRight: { color: '#2f7d5c' },
});
