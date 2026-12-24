// 1 вопрос, 2 вопроса, 5 вопросов — без Intl, чтобы не зависеть от движка.
export function questionsLabel(n: number): string {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return `${n} вопрос`;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return `${n} вопроса`;
  return `${n} вопросов`;
}
