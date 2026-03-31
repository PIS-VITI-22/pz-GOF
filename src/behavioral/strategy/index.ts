/*
 * Strategy — Поведінковий патерн
 * Розташування: src/behavioral/strategy
 * Призначення: інкапсулювати алгоритми і робити їх взаємозамінними.
 * Контекст використовує обрану стратегію для виконання логіки.
 * Запуск: викликати `runStrategy()` з прикладу.
 */
import { Context } from './Context';
import { ConcreteStrategyAsc } from './ConcreteStrategyAsc';
import { ConcreteStrategyDesc } from './ConcreteStrategyDesc';
export function runStrategy(): void {
  console.log('--- Strategy ---');
  const data = [5, 2, 9, 1];
  const context = new Context(new ConcreteStrategyAsc());
  context.doSomeBusinessLogic(data);
  context.setStrategy(new ConcreteStrategyDesc());
  context.doSomeBusinessLogic(data);
}

if (require.main === module) runStrategy();
