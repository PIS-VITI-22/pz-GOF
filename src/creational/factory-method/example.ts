import { ConcreteCreator } from './concrete-creator';

export function runFactoryMethodExample(): void {
  console.log('--- Factory Method ---');
  console.log(description);
  console.log('Приклад: фабрика створює різні продукти залежно від типу.');
  const creator = new ConcreteCreator();
  console.log('Створення продукту A:', creator.someOperation('A'));
  console.log('Створення продукту B:', creator.someOperation('B'));
  console.log('Патерн дозволяє підкласам вирішувати, який клас інстанціювати.');
}

export const description = 'Factory Method: створює об\'єкт через інтерфейс, делегує підкласу вибір конкретного типу.';

runFactoryMethodExample();