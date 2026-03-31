/*
 * Singleton — Породжувальний патерн
 * Розташування: src/creational/singleton
 * Призначення: гарантує наявність лише одного екземпляра класу
 * і надає глобальну точку доступу.
 * Запуск: викликати `runSingleton()` з прикладу.
 */

import { Singleton } from './Singleton';
export { Singleton } from './Singleton';

export function runSingleton(): void {
  console.log('--- Singleton ---');
  const s1 = Singleton.getInstance();
  const s2 = Singleton.getInstance();
  console.log('Same instance?', s1 === s2, 'id:', s1.id, s2.id);
}

if (require.main === module) runSingleton();
