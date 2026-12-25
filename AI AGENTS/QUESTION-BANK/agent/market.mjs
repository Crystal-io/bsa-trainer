// Спрос на навыки: какая доля вакансий бизнес- и системных аналитиков на Хабр
// Карьере упоминает каждый навык. Дописывает одну дату в market.csv.
// Запуск: node market.mjs [--dry]   (около минуты, до ~100 страниц, по 4 сразу)
import fs from 'node:fs';
import path from 'node:path';

const CSV = path.join(import.meta.dirname, 'market.csv');
const dry = process.argv.includes('--dry');
const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; research-script/1.0)' };
const MAX_VACANCIES = 80;

// Правила можно дополнять. Менять старое правило нельзя: ряд станет несравнимым.
const SKILLS = {
  'AI (любое упоминание)': /(?<![a-zа-яё])(ai|ии|llm|gpt|genai|chatgpt|claude|copilot|cursor)(?![a-zа-яё])|нейросет|искусственн\S* интеллект/i,
  'LLM': /(?<![a-z])llm/i,
  'AI-агенты': /(ai|ии|llm)[\s-]*агент|агентн\S+ (систем|архитект|сценар)|ai[\s-]agent|multi-?agent/i,
  'RAG': /(?<![a-z])rag(?![a-z])/i,
  'MCP': /(?<![a-z])mcp(?![a-z])/i,
  'Промпты': /промпт|prompt/i,
  'SQL': /(?<![a-z])sql(?![a-z])|postgres/i,
  'REST': /(?<![a-z])rest(ful)?(?![a-z])/i,
  'SOAP': /(?<![a-z])soap(?![a-z])/i,
  'OpenAPI / Swagger': /openapi|swagger/i,
  'GraphQL': /graphql/i,
  'gRPC': /grpc/i,
  'Kafka / RabbitMQ': /kafka|rabbit/i,
  'Микросервисы': /микросервис|microservice/i,
  'BPMN': /bpmn/i,
  'UML': /(?<![a-z])uml(?![a-z])/i,
  'C4': /(?<![a-z])c4(?![a-z0-9])/i,
  'Python': /python/i,
  'ETL / DWH': /(?<![a-z])(etl|dwh)(?![a-z])|хранилищ\S* данных/i,
  'НФТ': /нефункциональн|(?<![a-zа-яё])(нфт|nfr)(?![a-zа-яё])/i,
};

async function get(url) {
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
}

async function pool(items, size, fn) {
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) { const i = next++; out[i] = await fn(items[i]).catch(() => null); }
  }));
  return out;
}

const listUrl = p => `https://career.habr.com/api/frontend/vacancies?q=${encodeURIComponent('аналитик')}&type=all&per_page=50&page=${p}`;
const first = await (await get(listUrl(1))).json();
const pages = Array.from({ length: Math.min(first.meta.totalPages, 8) - 1 }, (_, i) => i + 2);
const rest = await pool(pages, 4, async p => (await get(listUrl(p))).json());
const isBsa = t => /аналит/i.test(t) && /систем|бизнес|business|system/i.test(t);
const vacancies = [...new Map([first, ...rest].filter(Boolean).flatMap(j => j.list)
  .filter(v => isBsa(v.title)).map(v => [v.id, v])).values()].slice(0, MAX_VACANCIES);

const texts = (await pool(vacancies, 4, async v => {
  const html = await (await get('https://career.habr.com' + v.href)).text();
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(m[1]);
      if (d['@type'] === 'JobPosting') return [v.title, d.description.replace(/<[^>]+>/g, ' '), ...v.skills.map(s => s.title)].join(' ');
    } catch { /* другой блок разметки */ }
  }
  return null;
})).filter(Boolean);

if (texts.length < 20) {
  console.error(`Прочитано только ${texts.length} вакансий из ${vacancies.length}: для подсчёта мало, market.csv не изменён.`);
  process.exit(1);
}

const date = new Date().toLocaleDateString('sv-SE');
const rows = Object.entries(SKILLS).map(([name, re]) => {
  const n = texts.filter(t => re.test(t)).length;
  return { name, n, share: Math.round((100 * n) / texts.length) };
});

const old = fs.existsSync(CSV) ? fs.readFileSync(CSV, 'utf8').trim().split('\n').slice(1).map(l => l.split(';')) : [];
const past = old.filter(r => r[0] !== date);
const dates = [...new Set(past.map(r => r[0]))].slice(-4);
console.log(`${date}: ${texts.length} вакансий BA/SA (прочитано из ${vacancies.length}). Погрешность доли до ±${Math.round(98 / Math.sqrt(texts.length))} п. п.`);
for (const r of rows.sort((a, b) => b.share - a.share)) {
  const prev = dates.map(d => past.find(x => x[0] === d && x[1] === r.name)?.[4] ?? '-');
  console.log(`${String(r.share).padStart(3)}%  ${r.name}${prev.length ? `   раньше: ${prev.join(' → ')}` : ''}`);
}
if (!dry) {
  const lines = [...past.map(r => r.join(';')), ...rows.map(r => [date, r.name, r.n, texts.length, r.share].join(';'))];
  fs.writeFileSync(CSV, 'date;skill;mentions;vacancies;share\n' + lines.join('\n') + '\n');
  console.log('Записано в market.csv');
}
