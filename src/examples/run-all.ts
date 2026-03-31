import { runFactoryMethodExample } from '../creational/factory-method';
import { runBuilderExample } from '../creational/builder';
import { runSingletonExample } from '../creational/singleton';
import { runAdapterExample } from '../structural/adapter';
import { runFacadeExample } from '../structural/facade';
import { runDecoratorExample } from '../structural/decorator';
import { runStrategyExample } from '../behavioral/strategy';
import { runObserverExample } from '../behavioral/observer';

function runAll(): void {
  console.log('==============================');
  console.log('Породжувальні патерни (Creational)');
  console.log('==============================');
  runFactoryMethodExample();
  runBuilderExample();
  runSingletonExample();

  console.log('\n==============================');
  console.log('Структурні патерни (Structural)');
  console.log('==============================');
  runAdapterExample();
  runFacadeExample();
  runDecoratorExample();

  console.log('\n==============================');
  console.log('Поведінкові патерни (Behavioral)');
  console.log('==============================');
  runStrategyExample();
  runObserverExample();
}

runAll();
