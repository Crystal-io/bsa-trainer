---
name: Навыки BA/SA 2026–2027
description: Какие навыки важно развивать бизнес- и системным аналитикам, список тем и подтем для тренажёра, источники и ограничения данных
type: project
---

# Какие навыки прокачивать бизнес- и системным аналитикам

Дата: 2026-12-24. По итогам в [`content/questions.json`](../content/questions.json) добавлено 9 тем по 10 вопросов, а затем ещё по 50 вопросов во все 14 тем.

## Вывод

1. **Техническая база остаётся входным билетом для системного аналитика**: интеграции, REST, SQL, BPMN, брокеры сообщений.
2. **AI стал второй опорой, и дело не в промптах.** Аналитику нужно уметь описать требования к AI-функции, критерии её качества и границы самостоятельности агента.
3. **Общение и критическое мышление не обесценились.** В опросе IIBA они на первых двух местах.
4. **Ценность смещается от «описал» к «помог решить»**: метрики, результат, приоритеты. Это вывод из обзоров, а не измеренная величина.

## Что показывают вакансии

Доля вакансий системного аналитика, где упомянут навык:

| Навык | HireHi, 1 051 вакансия | SkillStat, Москва, 539 вакансий |
|---|---|---|
| REST API | 63% | 59% |
| SQL | 62% | 58,3% |
| BPMN | 54% | 24,5% |
| UML | 50% | 21,9% |
| Kafka | 34% (вместе с RabbitMQ и другими брокерами) | 32,8% |
| Микросервисы | 24% | 28,8% |
| Swagger / OpenAPI | 22% | 19,3% / 16,3% |

BPMN и UML расходятся вдвое: методики подсчёта разные, поэтому точной доле верить не стоит.

Бизнес-аналитик (Huntr, 16 176 вакансий): SQL назван в 4 655, это около 29% (доля посчитана нами).

Вакансии **AI-бизнес-аналитика** в США (278 вакансий, TripleTen в пересказе EmpMonitor): AI-инструменты 47%, автоматизация процессов 45%, SQL 43%, интеграции через API 27%, создание AI-агентов 19%, промпты 18%, проверка качества ответов AI 12%. Это выборка ролей, уже связанных с AI. На всех аналитиков её переносить нельзя.

## Темы и подтемы

Приоритет — наша оценка по совокупности источников.

### Новые темы

| Приоритет | Тема (`id`) | Подтемы | Основание |
|---|---|---|---|
| Высокий | Требования к AI-функциям (`ai-req`) | критерии качества, evals, RAG и fine-tuning, галлюцинации, prompt injection, права агента, precision/recall, смена модели | Modern Analyst, OWASP |
| Высокий | AI в работе аналитика (`ai-work`) | контекст запроса, few-shot, проверка источников, персональные данные, MCP, контекстное окно, что не отдавать AI | IREB AI4RE, вакансии AI BA |
| Высокий | События и распределённые системы (`events`) | партиции и ключи Kafka, consumer group, saga, outbox, eventual consistency, circuit breaker, DLQ | Kafka примерно в трети вакансий SA |
| Высокий | Выявление требований и стейкхолдеры (`elicitation`) | истинная потребность, открытые вопросы, наблюдение, конфликты, RACI, проверяемость, допущения и ограничения | IIBA: общение и критическое мышление |
| Высокий | Процессы: BPMN и DMN (`process`) | шлюзы, потоки, граничные события, таймеры, таблицы решений, As-Is и To-Be | BPMN в 25–54% вакансий SA |
| Высокий | Аналитический SQL и качество данных (`data-adv`) | оконные функции, CTE, размножение строк в JOIN, NULL, медиана, lineage, OLTP и OLAP, data contract | SQL около 60% вакансий SA |
| Средний | Продуктовое мышление и метрики (`product`) | outcome и output, OST, A/B-тесты, воронка, RICE, MVP, когорты, cost of delay | Modern Analyst: outcome-first analysis |
| Средний | NFR, надёжность и схемы архитектуры (`reliability`) | SLI/SLO/SLA, перцентили, RPO/RTO, C4, ADR, трассировка, graceful degradation | микросервисы в 24–29% вакансий SA |
| Средний | Приватность и регулирование (`compliance`) | минимизация данных, privacy by design, DPIA, согласие, утечки, роли сторон, AI Act ст. 4 и 50, аудит | GDPR, AI Act; важно для ЕС и финтеха |

### Что уже было

SDLC и требования, SQL и модели данных, платёжные операции, API и интеграции, архитектура и безопасность. Эти темы актуальны и не менялись.

## Порядок изучения

1. API и интеграции → SQL и модели данных → Аналитический SQL.
2. Выявление требований → Процессы: BPMN и DMN.
3. События и распределённые системы → NFR и надёжность.
4. AI в работе аналитика → Требования к AI-функциям → Приватность и регулирование.
5. Продуктовое мышление: параллельно, особенно при движении к роли Product Owner.

## Насколько этому можно верить

- **Прочитано на странице источника:** SkillStat, HireHi, Huntr, EmpMonitor, Modern Analyst, IREB AI4RE.
- **Оригинал не открылся:** отчёт IIBA 2026 (2 120 участников; общение на первом месте, критическое мышление на втором) и WEF Future of Jobs 2025 (аналитическое мышление — ключевой навык примерно для 69% работодателей; быстрее всего растёт «AI и большие данные»). Цифры взяты из поисковой выдачи; перед публикацией сверить с оригиналом.
- **Не найдено:** доля обычных вакансий BA/SA с требованием AI. Есть примеры таких вакансий, но не статистика.
- **Мнение, а не данные:** Modern Analyst — статья практика. Часть агрегаторов продаёт курсы или услуги.
- **Перекос:** доли для SA взяты с русскоязычного рынка. Для Кипра и ЕС их нужно проверять отдельно.
- **Проверка фактов в вопросах:** Kafka, MCP, saga, outbox, OWASP, BPMN-шлюзы и события, DMN, SLI/SLO/SLA, circuit breaker, C4, OST, GDPR ст. 5, 25, 35 и AI Act ст. 4, 50 сверены с документацией или текстом норм. Позже по тексту норм сверены GDPR ст. 12, 20, 22, 33, 34, 83 и AI Act ст. 5, 25 и приложение III. Остальные вопросы, включая большую часть 700 вопросов второй волны, опираются на общепринятые определения и по источнику отдельно не сверялись.
- **Что может устареть:** ЕС обсуждает поправки к GDPR (Digital Omnibus), в том числе 96 часов вместо 72 для сообщения об утечке. На 24.12.2026 они не приняты.

## Источники

- [SkillStat: навыки системного аналитика](https://skillstat.ru/it/professions/system-analyst/skills/), 21.10.2026
- [HireHi: системный аналитик](https://hirehi.ru/blog/sistemnyy-analitik), данные на 8 ноября
- [Huntr: business analyst skills](https://huntr.co/resume-skills/business-analyst), 23.07.2026
- [EmpMonitor: AI business analyst skills](https://empmonitor.com/blog/ai-business-analyst-skills/), 17.11.2026
- [Modern Analyst: 10 trends BAs can't ignore in 2026](https://modernanalyst.com/Resources/Articles/tabid/115/ID/7126/10-Trends-BAs-Cant-Ignore-in-2026-and-the-Skills-to-Master-Now.aspx), 11.01.2026
- [IREB: AI4RE micro-credential](https://cpre.ireb.org/en/concept/ai4re-micro-credential)
- [IIBA: Global State of Business Analysis 2026](https://www.iiba.org/business-analysis-blogs/insight-enables-confidence-the-2026-global-state-of-business-analysis-report/) (оригинал не открылся)
- [WEF: Future of Jobs 2025, Skills outlook](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/) (оригинал не открылся)
- Для вопросов: [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/), [Kafka](https://kafka.apache.org/intro), [MCP](https://modelcontextprotocol.io/docs/learn/architecture), [microservices.io](https://microservices.io/patterns/data/saga.html), [Camunda](https://docs.camunda.io/docs/components/modeler/bpmn/gateways/), [Google SRE](https://sre.google/sre-book/service-level-objectives/), [C4](https://c4model.com/), [Product Talk](https://www.producttalk.org/opportunity-solution-trees/), [GDPR](https://gdpr-info.eu/art-35-gdpr/), [AI Act](https://artificialintelligenceact.eu/article/50/)
