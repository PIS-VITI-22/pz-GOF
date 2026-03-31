import { AddStrategy } from './add-strategy';
import { MultiplyStrategy } from './multiply-strategy';
import { ProcentegStrategy } from './procenteg';
import { DilennyaStrategy } from './dilennya';
import { Context } from './context';

export function runStrategyExample(): void {
  console.log('--- Strategy ---');
  console.log(description);
  console.log('Приклад: зміна стратегій додавання, множення та відсотків.');
  const context = new Context(new AddStrategy());
  console.log(`Add: ${context.executeStrategy(3, 4)}`);

  context.setStrategy(new MultiplyStrategy());
  console.log(`Multiply: ${context.executeStrategy(3, 4)}`);

  context.setStrategy(new ProcentegStrategy());
  console.log(`Percent (19.5% від 200): ${context.executeStrategy(200, 19.5)}`);

  context.setStrategy(new DilennyaStrategy());
  console.log(`Remainder (100 % 5): ${context.executeStrategy(100, 5)}`);
  console.log('Патерн дозволяє динамічно змінювати алгоритм без зміни коду Context.');
}

export const description = 'Strategy: інкапсулює алгоритми й робить їх взаємозамінними.';

runStrategyExample();