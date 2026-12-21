import React, { useState } from 'react';
import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Updates from 'expo-updates';
import TopicList from './src/screens/TopicList';
import Quiz from './src/screens/Quiz';

function UpdateBanner() {
  const { isUpdateAvailable, isUpdatePending } = Updates.useUpdates();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || (!isUpdateAvailable && !isUpdatePending)) return null;

  if (isUpdatePending) {
    return (
      <View style={ub.banner}>
        <Text style={ub.txt}>Обновление готово</Text>
        <TouchableOpacity onPress={() => Updates.reloadAsync()} style={ub.btn}>
          <Text style={ub.btnTxt}>Перезапустить</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={ub.banner}>
      <Text style={ub.txt}>Доступно обновление</Text>
      <TouchableOpacity
        onPress={async () => {
          try {
            await Updates.fetchUpdateAsync();
          } catch {
            setDismissed(true);
          }
        }}
        style={ub.btn}
      >
        <Text style={ub.btnTxt}>Скачать</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setDismissed(true)} style={ub.close}>
        <Text style={ub.closeTxt}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

function AppInner() {
  const insets = useSafeAreaInsets();
  const [topicId, setTopicId] = useState<string | null>(null);

  return (
    <View style={[st.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" />
      <UpdateBanner />
      <View style={st.header}>
        <View style={st.brand}>
          <Image source={require('./assets/mark.png')} style={st.mark} accessibilityLabel="BrainMe" />
          <Text style={st.h1}>BrainMe</Text>
        </View>
        <Text style={st.sub}>Без регистрации — прогресс хранится только на этом устройстве.</Text>
      </View>
      <View style={st.body}>
        {topicId ? (
          <Quiz topicId={topicId} onBack={() => setTopicId(null)} />
        ) : (
          <TopicList onPick={setTopicId} />
        )}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppInner />
    </SafeAreaProvider>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff6ea' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12, backgroundColor: '#1b2250' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  mark: { width: 28, height: 28 },
  h1: { fontSize: 22, fontWeight: '800', color: '#fff' },
  sub: { fontSize: 13, color: '#b9c0d6', marginTop: 4 },
  body: { flex: 1 },
});

const ub = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#ff8a3d',
  },
  txt: { flex: 1, color: '#1b2250', fontWeight: '600' },
  btn: { backgroundColor: '#1b2250', borderRadius: 8, paddingVertical: 6, paddingHorizontal: 12 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
  close: { padding: 4 },
  closeTxt: { color: '#1b2250', fontWeight: '700' },
});
