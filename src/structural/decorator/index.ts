/*
 * Decorator — Структурний патерн
 * Розташування: src/structural/decorator
 * Призначення: динамічно додавати відповідальність об'єктам, обгортаючи їх
 * у додаткові «декоратори». Не змінює клас об'єкта.
 * Запуск: викликати `runDecorator()` з прикладу.
 */

import { Component } from './Component';
import { ConcreteComponent } from './ConcreteComponent';
import { Decorator } from './Decorator';
import { ConcreteDecoratorA } from './ConcreteDecoratorA';

export { Component } from './Component';
export { ConcreteComponent } from './ConcreteComponent';
export { Decorator } from './Decorator';
export { ConcreteDecoratorA } from './ConcreteDecoratorA';

export function runDecorator(): void {
  console.log('--- Decorator ---');
  const simple = new ConcreteComponent();
  console.log('Simple:', simple.operation());
  const decorated = new ConcreteDecoratorA(simple);
  console.log('Decorated:', decorated.operation());
}

if (require.main === module) runDecorator();
