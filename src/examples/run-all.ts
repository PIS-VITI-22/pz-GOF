/*
 * Запуск всіх демонстрацій патернів
 * Файл: src/examples/run-all.ts
 * Викликає demo-функції з кожного модуля, щоб продемонструвати роботу патернів.
 */

import { runFactoryMethod } from '../creational/factory-method/index';
import { runBuilder } from '../creational/builder/index';
import { runSingleton } from '../creational/singleton/index';
import { runAdapter } from '../structural/adapter/index';
import { runFacade } from '../structural/facade/index';
import { runDecorator } from '../structural/decorator/index';
import { runStrategy } from '../behavioral/strategy/index';
import { runObserver } from '../behavioral/observer/index';

function runAll(): void {
  runFactoryMethod();
  runBuilder();
  runSingleton();
  runAdapter();
  runFacade();
  runDecorator();
  runStrategy();
  runObserver();
}

if (require.main === module) runAll();

export { runAll };
