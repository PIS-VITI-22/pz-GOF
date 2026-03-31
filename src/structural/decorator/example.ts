import { ConcreteComponent } from './concrete-component';
import { DecoratorA } from './decorator-a';
import { DecoratorB } from './decorator-b';

export function runDecoratorExample(): void {
  console.log('--- Decorator ---');
  console.log(description);
  console.log('Приклад: динамічне додавання поведінки через обгортки.');
  const simple = new ConcreteComponent();
  console.log('Простий компонент:', simple.operation());

  const decorated = new DecoratorB(new DecoratorA(simple));
  console.log('Декорований компонент:', decorated.operation());
  console.log('Патерн дозволяє розширювати функціональність без зміни класу.');
}

export const description = 'Decorator: додає динамічно поведінку об\'єкту обгорткою.';

runDecoratorExample();