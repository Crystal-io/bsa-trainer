// Единственный способ, которым агент меняет банк вопросов.
//
//   node bank.mjs stats                     темы, свободные места, просроченные проверки
//   node bank.mjs show <тема>               все вопросы темы: что уже спрашивали
//   node bank.mjs unsourced <тема> [N]      N вопросов темы без источника, для ревизии
//   node bank.mjs check <партия.json>       формат, длина, дубли, источники
//   node bank.mjs blind <партия.json>       вопросы без ответов для независимой проверки
//   node bank.mjs apply <партия.json>       записать, если check и слепая проверка пройдены
//
// Партия: { "topics": [{ id, name }],
//           "add":    [{ topic, q, options, correct, why, source, reviewBy? }],
//           "update": [{ topic, old, q, options, correct, why, source, reviewBy?, reason }],
//           "retire": [{ topic, old, reason }] }
// old — точный текст вопроса, который меняется или убирается.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.env.BANK_ROOT || path.join(import.meta.dirname, '..', '..', '..');
const BANK = path.join(ROOT, 'content', 'questions.json');
const README = path.join(ROOT, 'README.md');

const MAX_ADD = 12;          // за одну неделю
const MAX_UPDATE = 15;
const MAX_RETIRE = 5;
const TOPIC_CAP = 80;        // тест идёт по всей теме подряд, длиннее его не проходят
const NEW_TOPIC_MIN = 8;     // тема из двух вопросов бесполезна

const today = new Date().toLocaleDateString('sv-SE');
const readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const bank = readJson(BANK);
const topicOf = id => bank.topics.find(t => t.id === id);

const norm = s => ` ${s.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
const grams = s => { const n = norm(s), r = new Set(); for (let i = 0; i < n.length - 2; i++) r.add(n.slice(i, i + 3)); return r; };
const similar = (a, b) => { let k = 0; for (const x of a) if (b.has(x)) k++; return k / (a.size + b.size - k); };

// Ответ на слепую проверку привязан к тексту: правка вопроса его обнуляет.
const idOf = x => crypto.createHash('sha1').update(JSON.stringify([x.q, x.options])).digest('hex').slice(0, 8);

function loadBatch(file) {
  const b = readJson(file);
  return { topics: b.topics ?? [], add: b.add ?? [], update: b.update ?? [], retire: b.retire ?? [] };
}

const findOld = x => topicOf(x.topic)?.questions.find(q => q.q === x.old);
const sameQuestion = (x, old) => old && x.q === old.q && x.correct === old.correct
  && JSON.stringify(x.options) === JSON.stringify(old.options);

// Слепую проверку проходит всё, где изменился сам вопрос, а не только источник.
const needsBlind = b => [...b.add, ...b.update.filter(x => !sameQuestion(x, findOld(x)))];

function check(b) {
  const errors = [], warnings = [];
  const err = (x, m) => errors.push(`${m}\n    «${x.q ?? x.old ?? x.id}»`);
  const warn = (x, m) => warnings.push(`${m}\n    «${x.q}»`);

  if (b.add.length > MAX_ADD) errors.push(`Новых вопросов ${b.add.length}, за неделю можно не больше ${MAX_ADD}`);
  if (b.update.length > MAX_UPDATE) errors.push(`Правок ${b.update.length}, можно не больше ${MAX_UPDATE}`);
  if (b.retire.length > MAX_RETIRE) errors.push(`Убираемых ${b.retire.length}, можно не больше ${MAX_RETIRE}`);

  for (const t of b.topics) {
    if (!/^[a-z][a-z0-9-]{1,23}$/.test(t.id ?? '')) err(t, 'id темы: латиница, цифры и дефис');
    if (!t.name) err(t, 'У темы нет названия');
    if (topicOf(t.id)) err(t, 'Такая тема уже есть');
    if (b.add.filter(x => x.topic === t.id).length < NEW_TOPIC_MIN) err(t, `В новой теме должно быть не меньше ${NEW_TOPIC_MIN} вопросов`);
  }

  for (const x of [...b.update, ...b.retire]) {
    if (!findOld(x)) err(x, `Вопрос не найден в теме ${x.topic}`);
    if (!x.reason) err(x, 'Не указана причина (reason)');
  }

  for (const x of [...b.add, ...b.update]) {
    const known = topicOf(x.topic) || b.topics.some(t => t.id === x.topic);
    if (!known) err(x, `Нет темы ${x.topic}`);
    if (typeof x.q !== 'string' || !Array.isArray(x.options) || x.options.length !== 4
      || x.options.some(o => typeof o !== 'string' || !o.trim()) || typeof x.why !== 'string') {
      err(x, 'Нужны q, четыре варианта строками и why');
      continue;
    }
    if (![0, 1, 2, 3].includes(x.correct)) { err(x, 'correct должен быть от 0 до 3'); continue; }
    if (new Set(x.options.map(norm)).size !== 4) err(x, 'Варианты повторяются');
    if (x.options.some(o => /(вс[её]|ничего|любо\S+|оба|нет верн\S+).{0,12}(перечисл|вариант|ответ)/i.test(o))) err(x, 'Нельзя вариант «всё перечисленное» и подобные');
    if (x.q.length > 170) err(x, `Вопрос длиннее 170 знаков (${x.q.length})`);
    if (x.options.some(o => o.length > 110)) err(x, 'Вариант длиннее 110 знаков');
    if (x.why.length < 40 || x.why.length > 240) err(x, `Пояснение должно быть от 40 до 240 знаков (${x.why.length})`);
    if (!/^https:\/\/[^\s]+\.[^\s]+$/.test(x.source ?? '')) err(x, 'Нет source: ссылка https на страницу, где это прочитано');
    if (x.reviewBy !== undefined && (!/^\d{4}-\d{2}-\d{2}$/.test(x.reviewBy) || x.reviewBy <= today)) err(x, 'reviewBy: будущая дата ГГГГ-ММ-ДД');

    if (sameQuestion(x, findOld(x))) continue;
    const text = [x.q, ...x.options, x.why].join(' ');
    if (!x.reviewBy && /(?<!\d)20[2-9]\d(?!\d)|сейчас|на сегодня|новейш|последн\S+ верси|версия \d/i.test(text)) err(x, 'Факт привязан ко времени: нужна дата перепроверки reviewBy');
    const len = x.options.map(o => o.length);
    const rival = Math.max(...len.filter((_, i) => i !== x.correct));
    if (len[x.correct] > rival * 1.3) err(x, `Верный вариант заметно длиннее остальных (${len[x.correct]} против ${rival})`);
  }

  const fresh = needsBlind(b).filter(x => typeof x.q === 'string' && x.options?.length === 4 && x.options[x.correct]);
  const longest = fresh.filter(x => x.options.every((o, i) => i === x.correct || o.length < x.options[x.correct].length));
  if (fresh.length >= 5 && longest.length / fresh.length > 0.4) errors.push(`Верный вариант самый длинный в ${longest.length} из ${fresh.length} вопросов: можно угадать не читая. Допустимо не больше 40%`);

  const gone = new Set([...b.update, ...b.retire].map(x => x.old));
  const pool = bank.topics.flatMap(t => t.questions.filter(q => !gone.has(q.q))
    .map(q => ({ topic: t.id, q: q.q, gq: grams(q.q), ga: grams(q.options[q.correct]) })));
  for (const x of fresh) {
    const me = { topic: x.topic, q: x.q, gq: grams(x.q), ga: grams(x.options[x.correct]) };
    for (const y of pool) {
      const s = similar(me.gq, y.gq), a = similar(me.ga, y.ga);
      if (s >= 0.8 || (s >= 0.45 && a >= 0.45)) err(x, `Дубль вопроса из ${y.topic}: «${y.q}»`);
      else if (s >= 0.5 || a >= 0.6) warn(x, `Похоже на вопрос из ${y.topic}, проверь смысл: «${y.q}»`);
    }
    pool.push(me);
  }

  for (const t of [...bank.topics, ...b.topics]) {
    const size = (t.questions?.length ?? 0) + b.add.filter(x => x.topic === t.id).length - b.retire.filter(x => x.topic === t.id).length;
    if (size > TOPIC_CAP) errors.push(`В теме ${t.id} станет ${size} вопросов, предел ${TOPIC_CAP}: убери слабые или открой новую тему`);
  }
  return { errors, warnings };
}

function printCheck({ errors, warnings }) {
  warnings.forEach(w => console.log('?', w));
  errors.forEach(e => console.log('✗', e));
  console.log(errors.length ? `Ошибок: ${errors.length}` : `Проверка пройдена, предупреждений: ${warnings.length}`);
  return errors.length === 0;
}

const side = (file, kind) => file.replace(/\.json$/, `.${kind}.json`);
const LETTERS = ['A', 'B', 'C', 'D'];
// Порядок вариантов зависит от id: одинаков при повторном запуске, но не выдаёт ответ.
const orderOf = id => [0, 1, 2, 3].map(i => [crypto.createHash('sha1').update(id + i).digest('hex'), i]).sort().map(x => x[1]);

function blind(file, b) {
  const list = needsBlind(b).map(x => {
    const id = idOf(x), order = orderOf(id);
    return { id, q: x.q, options: Object.fromEntries(order.map((oi, i) => [LETTERS[i], x.options[oi]])) };
  });
  fs.writeFileSync(side(file, 'blind'), JSON.stringify(list, null, 2) + '\n');
  console.log(`${list.length} вопросов без ответов: ${side(file, 'blind')}`);
  console.log(`Ответы проверяющего ждут в ${side(file, 'answers')}: [{ "id", "answer": "A–D", "ambiguous": true|false, "note" }]`);
}

function grade(file, b) {
  const list = needsBlind(b);
  if (!list.length) return true;
  const f = side(file, 'answers');
  if (!fs.existsSync(f)) { console.log(`✗ Нет ответов слепой проверки: ${f}`); return false; }
  const answers = new Map(readJson(f).map(a => [a.id, a]));
  let bad = 0;
  for (const x of list) {
    const id = idOf(x), a = answers.get(id);
    const right = LETTERS[orderOf(id).indexOf(x.correct)];
    const problem = !a ? 'нет ответа (вопрос новый или изменён после проверки)'
      : a.ambiguous !== false ? `вопрос неоднозначный: ${a.note ?? ''}`
      : a.answer !== right ? `проверяющий выбрал ${a.answer}, ключ ${right}: ${a.note ?? ''}` : null;
    if (problem) { bad++; console.log(`✗ ${id} ${problem}\n    «${x.q}»`); }
  }
  console.log(`Слепая проверка: ${list.length - bad} из ${list.length} совпали`);
  return bad === 0;
}

const plural = (n, one, few, many) => ({ one, few }[new Intl.PluralRules('ru').select(n)] ?? many);

function apply(file, b) {
  const checked = printCheck(check(b));
  if (!checked || !grade(file, b)) { console.log('Банк не изменён.'); process.exit(1); }
  const clean = x => ({ q: x.q, options: x.options, correct: x.correct, why: x.why, source: x.source, checked: today, ...(x.reviewBy && { reviewBy: x.reviewBy }) });
  for (const t of b.topics) bank.topics.push({ id: t.id, name: t.name, questions: [] });
  for (const x of b.update) Object.assign(findOld(x), { reviewBy: undefined }, clean(x));
  for (const x of b.retire) { const t = topicOf(x.topic); t.questions = t.questions.filter(q => q.q !== x.old); }
  for (const x of b.add) topicOf(x.topic).questions.push({ ...clean(x), added: today });
  fs.writeFileSync(BANK, JSON.stringify(bank, null, 2) + '\n');

  const n = bank.topics.reduce((s, t) => s + t.questions.length, 0), m = bank.topics.length;
  const line = `${n} ${plural(n, 'вопрос', 'вопроса', 'вопросов')} в ${m} ${plural(m, 'теме', 'темах', 'темах')}`;
  const readme = fs.readFileSync(README, 'utf8');
  fs.writeFileSync(README, readme.replace(/\d+ вопрос\S* в \d+ тем\S*/, line));
  console.log(`Записано: +${b.add.length}, исправлено ${b.update.length}, убрано ${b.retire.length}. В банке ${line}.`);
}

function stats() {
  const since = new Date(Date.now() - 56 * 864e5).toLocaleDateString('sv-SE');
  const overdue = [];
  console.log('тема          всего  место  за 8 нед.  без источника');
  for (const t of bank.topics) {
    const q = t.questions;
    overdue.push(...q.filter(x => x.reviewBy && x.reviewBy <= today).map(x => `${t.id}: «${x.q}», срок ${x.reviewBy}, ${x.source}`));
    console.log([t.id.padEnd(13), String(q.length).padStart(5), String(TOPIC_CAP - q.length).padStart(6),
      String(q.filter(x => x.added >= since).length).padStart(10), String(q.filter(x => !x.source).length).padStart(14)].join(' '));
  }
  console.log(`Всего ${bank.topics.reduce((s, t) => s + t.questions.length, 0)}. Пора перепроверить: ${overdue.length}`);
  overdue.forEach(o => console.log('  ' + o));
}

const [cmd, arg, n] = process.argv.slice(2);
const needTopic = () => topicOf(arg) ?? (console.error(`Нет темы ${arg}. Есть: ${bank.topics.map(t => t.id).join(', ')}`), process.exit(1));
if (cmd === 'stats') stats();
else if (cmd === 'show') needTopic().questions.forEach(q => console.log(`- ${q.q} → ${q.options[q.correct]}`));
else if (cmd === 'unsourced') console.log(JSON.stringify(needTopic().questions.filter(q => !q.source).slice(0, Number(n) || 10), null, 2));
else if (cmd === 'check' && arg) process.exit(printCheck(check(loadBatch(arg))) ? 0 : 1);
else if (cmd === 'blind' && arg) blind(arg, loadBatch(arg));
else if (cmd === 'apply' && arg) apply(arg, loadBatch(arg));
else { console.error('Команды: stats | show <тема> | unsourced <тема> [N] | check|blind|apply <партия.json>'); process.exit(1); }
