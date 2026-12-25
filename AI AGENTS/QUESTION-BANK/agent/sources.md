# Источники

Список ведёт агент, править можно и руками. Виды сигналов: **Р** рынок, **С** стандарты и нормы, **Т** технологии, **И** исследования, **П** практика (мнение).
«Проверено»: страница открылась и на ней был нужный материал. «Отвечает»: сервер отдал страницу, содержание ещё не читали.

## Каждый запуск

| Источник | Вид | Что смотреть | Проверено |
|---|---|---|---|
| `market.mjs`: [Хабр Карьера](https://career.habr.com/vacancies?q=аналитик&type=all) | Р | доли навыков в вакансиях BA/SA | 2026-12-25, 46 вакансий |
| [Блог MCP](https://blog.modelcontextprotocol.io/) | Т | новые версии и расширения, есть даты | 2026-12-25 |
| [Anthropic Engineering](https://www.anthropic.com/engineering) | Т | агенты, evals, память, есть даты. Поставщик: о своих продуктах это П | 2026-12-25 |
| [RE Magazine, IREB](https://re-magazine.ireb.org/) | П, И | инженерия требований, есть даты | 2026-12-25 |
| [Modern Analyst](https://www.modernanalyst.com/Resources/Articles.aspx) | П | статьи практиков, есть даты | 2026-12-25 |
| [Хабр: анализ и проектирование систем](https://habr.com/ru/hubs/analysis_design/articles/) | П | что болит у аналитиков, даты относительные | 2026-12-25 |

## Фокус 1: AI и агенты

| Источник | Вид | Что смотреть | Проверено |
|---|---|---|---|
| [Спецификация MCP](https://modelcontextprotocol.io/specification/latest) | Т | текущая версия и разделы | 2026-12-25, версия 2026-07-28 |
| [MCP: авторизация](https://modelcontextprotocol.io/specification/latest/basic/authorization), [инструменты](https://modelcontextprotocol.io/specification/latest/server/tools), [безопасность](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices), [Tasks](https://modelcontextprotocol.io/extensions/tasks/overview) | Т | права, ошибки, подтверждения, долгие задачи | 2026-12-25 |
| [Evals для агентов](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), [надёжность evals](https://www.anthropic.com/research/building-strong-safety-evaluations) | Т | как принимать работу агента. Поставщик: о своих продуктах это П | 2026-12-25 |
| [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) | С | риски AI-функций; есть отдельные списки на 2026 год и для агентов, ещё не читали | 2026-12-25 |
| [A2A Protocol](https://a2a-protocol.org/latest/) | Т | общение агентов между собой | отвечает |
| [IREB AI4RE](https://cpre.ireb.org/en/concept/ai4re-micro-credential) | С | что должен знать аналитик об AI | отвечает |

## Фокус 2: интеграции, данные, архитектура

| Источник | Вид | Что смотреть | Проверено |
|---|---|---|---|
| [Technology Radar](https://www.thoughtworks.com/radar) | Т | выходит раз в полгода | 2026-12-25, выпуск 35, ноябрь 2026; отметок «новое» в тексте нет |
| [OpenAPI](https://spec.openapis.org/oas/latest.html) | С | версия спецификации | отвечает |
| [AsyncAPI](https://www.asyncapi.com/blog) | Т | события и контракты | отвечает |
| [Kafka](https://kafka.apache.org/blog) | Т | новые выпуски | отвечает |
| [PostgreSQL](https://www.postgresql.org/about/newsarchive/) | Т | новые выпуски | отвечает |
| [Martin Fowler](https://martinfowler.com/) | П | архитектура и работа с AI | отвечает |

## Фокус 3: ремесло аналитика

| Источник | Вид | Что смотреть | Проверено |
|---|---|---|---|
| [Блог IIBA](https://www.iiba.org/business-analysis-blogs/) | С, П | направление профессии; список без дат, отдельные статьи могут ответить 403 | 2026-12-25 |
| [Product Talk](https://www.producttalk.org/blog/) | П | discovery и метрики | отвечает |
| [SkillStat](https://skillstat.ru/it/professions/system-analyst/skills/) | Р | навыки SA, вторая точка к `market.mjs` | отвечает |
| [Huntr](https://huntr.co/resume-skills/business-analyst) | Р | навыки BA на англоязычном рынке | отвечает |

## Фокус 0: правила, домен, профессия целиком

| Источник | Вид | Что смотреть | Проверено |
|---|---|---|---|
| [AI Act, Еврокомиссия](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | С | сроки, первоисточник | 2026-12-25 |
| [AI Act, график](https://artificialintelligenceact.eu/implementation-timeline/) | С | все даты в одном месте | 2026-12-25 |
| [AI Act, статьи по номерам](https://artificialintelligenceact.eu/article/50/) | С | текст статьи и дата применения; неофициальный сайт | 2026-12-25, статьи 4, 14, 26, 50 |
| [EDPB](https://www.edpb.europa.eu/news/news_en) | С | трактовки GDPR; новости национальных органов не позиция EDPB | 2026-12-25 |
| [EBA](https://www.eba.europa.eu/publications-and-media/press-releases) | С | платежи, PSD3 и PSR; за 25.11–14.12.2026 о них ничего | 2026-12-25 |
| [GDPR, текст](https://gdpr-info.eu/) | С | номера статей | отвечает |
| [DORA Research](https://dora.dev/research/) | И | ежегодный отчёт о разработке | 2026-12-25, последний отчёт 2025 года, полный текст не читали |

## Не подходят

| Источник | Почему | Дата |
|---|---|---|
| API hh.ru, `api.hh.ru/vacancies` | отказ 403 без регистрации приложения | 2026-12-25 |
| Поиск Хабр Карьеры по двум словам | складывает условия через «или», доли по нему не посчитать | 2026-12-25 |
| BA Times, https://www.batimes.com/ | WebFetch получает 403 | 2026-12-25 |
| OMG, https://www.omg.org/spec/BPMN | отказ 403; для BPMN бери документацию Camunda | 2026-12-25 |
| Remotive, Arbeitnow | вакансий BA/SA единицы, доли считать не на чем | 2026-12-25 |
