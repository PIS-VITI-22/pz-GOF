import { Adaptee } from './adaptee';
import { Adapter } from './adapter';

export function runAdapterExample(): void {
  console.log('--- Adapter ---');
  console.log(description);
  console.log('Приклад: адаптація несумісного інтерфейсу Adaptee до Target.');
  const adaptee = new Adaptee();
  const adapter = new Adapter(adaptee);
  console.log('Результат через адаптер:', adapter.request());
  console.log('Патерн дозволяє використовувати класи з різними інтерфейсами.');
}

export const description = 'Adapter: дозволяє інтерфейсу класу працювати з іншим інтерфейсом.';

runAdapterExample();