import { runFactoryMethodDemo } from '../src/creational/factory-method/DialogFactory';
import { runSingletonDemo } from '../src/creational/singleton/LoggerSingleton';
import { runAdapterDemo } from '../src/structural/adapter/SocketAdapter';
import { runFacadeDemo } from '../src/structural/facade/NotificationFacade';
import { runStrategyDemo } from '../src/behavioral/strategy/CompressionStrategy';
import { runObserverDemo } from '../src/behavioral/observer/NewsPublisher';

console.log('--- Factory Method Demo ---');
runFactoryMethodDemo();

console.log('\n--- Singleton Demo ---');
runSingletonDemo();

console.log('\n--- Adapter Demo ---');
runAdapterDemo();

console.log('\n--- Facade Demo ---');
runFacadeDemo();

console.log('\n--- Strategy Demo ---');
runStrategyDemo();

console.log('\n--- Observer Demo ---');
runObserverDemo();
