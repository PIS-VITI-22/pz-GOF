import { runFactoryMethodExample } from '../creational/factory-method';
import { runBuilderExample } from '../creational/builder';
import { runSingletonExample } from '../creational/singleton';
import { runAdapterExample } from '../structural/adapter';
import { runFacadeExample } from '../structural/facade';
import { runDecoratorExample } from '../structural/decorator';
import { runStrategyExample } from '../behavioral/strategy';
import { runObserverExample } from '../behavioral/observer';

const patterns = {
  'factory-method': runFactoryMethodExample,
  'builder': runBuilderExample,
  'singleton': runSingletonExample,
  'adapter': runAdapterExample,
  'facade': runFacadeExample,
  'decorator': runDecoratorExample,
  'strategy': runStrategyExample,
  'observer': runObserverExample,
};

const patternName = process.argv[2];

if (patternName && patterns[patternName as keyof typeof patterns]) {
  console.log(`Запуск патерна: ${patternName}`);
  patterns[patternName as keyof typeof patterns]();
} else {
  console.log('Доступні патерни:');
  Object.keys(patterns).forEach(name => console.log(`- ${name}`));
  console.log('Використання: npm run single <pattern-name>');
}
