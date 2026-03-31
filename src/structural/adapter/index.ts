/*
 * Adapter — Структурний патерн
 * Розташування: src/structural/adapter
 * Призначення: дозволяє сумістити несумісні інтерфейси (перекладає виклики).
 * Запуск: викликати `runAdapter()` з прикладу.
 */

import { Adaptee } from './Adaptee';
import { Adapter } from './Adapter';
import { Target } from './Target';

export { Adaptee } from './Adaptee';
export { Adapter } from './Adapter';
export { Target } from './Target';

export function runAdapter(): void {
  console.log('--- Adapter ---');
  const adaptee = new Adaptee();
  const adapter = new Adapter(adaptee);
  console.log(adapter.request());
}

if (require.main === module) runAdapter();
