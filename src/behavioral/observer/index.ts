/**
 * Observer pattern - дозволяє об'єктам спостерігати за змінами в 
 * іншому об'єкті та реагувати на ці зміни.
 * У цьому прикладі ми створюємо клас EventEmitter, який дозволяє 
 * підписуватися на події та повідомляти підписників про зміни.
 */

type Listener = (data: string) => void;

export class EventEmitter {
  private listeners: Listener[] = [];

  subscribe(fn: Listener) { this.listeners.push(fn); }
  notify(data: string) { this.listeners.forEach(fn => fn(data)); }
}

export function observerDemo() {
  console.log('\n=== OBSERVER ===');
  const shop = new EventEmitter();

  shop.subscribe((item) => console.log(`Покупець 1 бачить: ${item}`));
  shop.subscribe((item) => console.log(`Покупець 2 бачить: ${item}`));

  shop.notify('Новий товар: iPhone');
}
