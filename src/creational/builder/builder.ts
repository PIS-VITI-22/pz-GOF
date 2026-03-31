export interface Builder {
  // Скидає внутрішній стан білдера
  reset(): void;
  // Кроки побудови (приклад)
  producePartA(): void;
  producePartB(): void;
}