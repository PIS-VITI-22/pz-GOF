/*
 * Builder — Породжувальний патерн
 * Розташування: src/creational/builder
 * Призначення: поетапне створення складних об'єктів. Використовують
 * `Director` для визначення послідовностей кроків, а `ConcreteBuilder`
 * безпосередньо збирає `Product`.
 * Запуск: викликати `runBuilder()` з прикладу.
 */

import { Product } from './Product';
import { Builder } from './Builder';
import { ConcreteBuilder } from './ConcreteBuilder';
import { Director } from './Director';

// Демонстрація використання
export function runBuilder(): void {
  console.log('--- Builder ---');
  const director = new Director();
  const builder = new ConcreteBuilder();
  director.setBuilder(builder);

  director.buildMinimal();
  const p1 = builder.getProduct();
  console.log('Minimal parts:', p1.listParts());

  director.buildFull();
  const p2 = builder.getProduct();
  console.log('Full parts:', p2.listParts());
}

if (require.main === module) runBuilder();
