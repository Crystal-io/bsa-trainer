# BrainMe — Android/iOS приложение

Нативная оболочка над тем же тренажёром, что живёт в [`../web`](../web): тесты для
подготовки бизнес-системных аналитиков, офлайн, без регистрации. Банк вопросов —
общий файл [`../content/questions.json`](../content/questions.json), не копия.

Построено так же, как [Driver](https://github.com/Crystal-io/driver): Expo SDK 58,
один `App.tsx`-экран без роутера, `expo-updates` для доставки обновлений без
публикации в сторе.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Expo SDK 58, React Native 0.88, React 19, TypeScript |
| Навигация | Ручное переключение состояния в `App.tsx` (список тем ↔ тест) |
| Локальное хранилище | `AsyncStorage` — только лучший результат по теме |
| Банк вопросов | `../content/questions.json`, виден через `metro.config.js` (watchFolders) |
| OTA-обновления | `expo-updates` / EAS Update |
| Иконка/маскот | Сова с книгой, см. [`../brand`](../brand) |

Имя дисплея — `BrainMe` (`app.json`). Технические идентификаторы (slug
`bsa-trainer`, package `com.darkwingduck.bsatrainer`, EAS-проект) оставлены
как есть, чтобы не терять уже созданный EAS-проект и историю сборок.

## Структура

```
App.tsx                   Шапка, баннер OTA-обновления, переключение экранов
src/
  types.ts                 Типы вопроса/темы/лучшего результата
  shuffle.ts               Перемешивание вопросов и вариантов
  storage.ts               AsyncStorage: чтение/запись лучшего результата
  data/questions.ts         Импорт общего банка вопросов
  screens/
    TopicList.tsx           Список тем и прогресс по каждой
    Quiz.tsx                Вопрос → ответ → следующий → результат с разбором
```

## Запуск

```bash
npm install
npx expo start
```

Открыть в Expo Go по QR, или `npx expo start --web` для проверки в браузере без
телефона.

```bash
npx tsc --noEmit     # типы
npx expo-doctor       # здоровье конфигурации и зависимостей
```

## EAS (облачная сборка, OTA-обновления)

Проект уже создан и привязан: `@darkwingmike/bsa-trainer`
(https://expo.dev/accounts/darkwingmike/projects/bsa-trainer).

```bash
eas build --profile preview --platform android   # собрать устанавливаемый APK
eas update --channel preview --message "..."      # отправить обновление на устройства с этой сборкой
```

Первая сборка (`preview`, Android) — 2026-12-17:
https://expo.dev/accounts/darkwingmike/projects/bsa-trainer/builds/b8698966-a59f-44b6-ac39-2df3f1ee053b

Актуальная сборка с финальной иконкой (B, M и молния) — 2026-12-21:
https://expo.dev/accounts/darkwingmike/projects/bsa-trainer/builds/46aaef8d-837e-428e-b42e-86a3d26aa582
Прямая ссылка на APK (действует до 2027-01-04):
https://expo.dev/artifacts/eas/egXtjaCos2h-h8eHrlA0ThW4QxlG3FYEhEZ3hEQOZRs.apk

## Данные и приватность

Всё хранится на устройстве (`AsyncStorage`, только лучший результат по теме).
Сервера нет, аккаунта нет, аналитики нет.
