/*
 * Factory Method — Породжувальний патерн
 * Розташування: src/creational/factory-method
 * Призначення: відокремити створення об'єктів від їх використання.
 * Запуск: викликати `runFactoryMethod()` з прикладу.
 */

import { Creator } from './Creator';

export { Product } from './Product';
export { ConcreteProductA } from './ConcreteProductA';
export { ConcreteProductB } from './ConcreteProductB';
export { Creator } from './Creator';

// Демонстрація: створюємо два різні продукти через `Creator`
export function runFactoryMethod(): void {
  console.log('--- Factory Method ---');
  const creator = new Creator();
  const a = creator.create('A');
  const b = creator.create('B');
  console.log(a.operation());
  console.log(b.operation());
}

if (require.main === module) runFactoryMethod();
