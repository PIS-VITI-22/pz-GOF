/*
 * Facade — Структурний патерн
 * Розташування: src/structural/facade
 * Призначення: надає спрощений інтерфейс до складної підсистеми.
 * Запуск: викликати `runFacade()` з прикладу.
 */

import { SubsystemA } from './SubsystemA';
import { SubsystemB } from './SubsystemB';
import { Facade } from './Facade';

export { SubsystemA } from './SubsystemA';
export { SubsystemB } from './SubsystemB';
export { Facade } from './Facade';

export function runFacade(): void {
  console.log('--- Facade ---');
  const facade = new Facade();
  console.log(facade.operation());
}

if (require.main === module) runFacade();
