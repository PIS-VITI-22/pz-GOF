import { runFactoryMethodDemo } from '../src/creational/factory-method';
import { runBuilderDemo } from '../src/creational/builder';
import { runAdapterDemo } from '../src/structural/adapter';
import { runFacadeDemo } from '../src/structural/facade';
import { runStrategyDemo } from '../src/behavioral/strategy';
import { runObserverDemo } from '../src/behavioral/observer';

function main(): void {
  console.log('GoF patterns demo in TypeScript');
  runFactoryMethodDemo();
  runBuilderDemo();
  runAdapterDemo();
  runFacadeDemo();
  runStrategyDemo();
  runObserverDemo();
}

main();
