/*
 * Observer — Поведінковий патерн
 * Розташування: src/behavioral/observer
 * Призначення: дозволяє об'єктам підписуватися на оновлення іншого об'єкта
 * (підписник/видавець). Коли стан Subject змінюється, всі Observer отримують повідомлення.
 * Запуск: викликати `runObserver()` з прикладу.
 */
import {Subject} from './Subject';
import {ConcreteObserver} from './ConcreteObserver';
export { Observer } from './Observer';


export function runObserver(): void {
  console.log('--- Observer ---');
  const subject = new Subject();
  const o1 = new ConcreteObserver('Observer1');
  const o2 = new ConcreteObserver('Observer2');
  const o3 = new ConcreteObserver('Observer3');
  const o4 = new ConcreteObserver('Observer4');

  subject.attach(o1);
  subject.attach(o2);
  subject.attach(o3);
  subject.attach(o4);


  subject.state = 42;
  subject.notify();
}

if (require.main === module) runObserver();
