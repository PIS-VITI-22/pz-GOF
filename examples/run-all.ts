import { EmailSender, SMSSender } from '../src/creational/factory-method';
import { PizzaBuilder } from '../src/creational/builder';
import { AppLogger } from '../src/creational/singleton';
import { LegacyLoggerAdapter } from '../src/structural/adapter';
import { ComputerFacade } from '../src/structural/facade';
import { SimpleCoffee, MilkDecorator, SugarDecorator, VanillaDecorator } from '../src/structural/decorator';
import { CashPayment, CardPayment, CryptoPayment, Checkout } from '../src/behavioral/strategy';
import { EventEmitter, EmailObserver, LogObserver } from '../src/behavioral/observer';

// ─── Creational ───────────────────────────────────────────
console.log('=== Factory Method ===');
const emailSender = new EmailSender();
const smsSender = new SMSSender();
emailSender.notify('Ваше замовлення підтверджено');
smsSender.notify('Код підтвердження: 1234');

console.log('\n=== Builder ===');
const pizza = new PizzaBuilder()
  .setSize('Large')
  .setCrust('Thin')
  .setSauce('Tomato')
  .addTopping('Cheese')
  .addTopping('Mushrooms')
  .build();
pizza.describe();

console.log('\n=== Singleton ===');
const logger1 = AppLogger.getInstance();
const logger2 = AppLogger.getInstance();
logger1.log('Застосунок запущено');
logger2.log('Користувач увійшов');
console.log('logger1 === logger2:', logger1 === logger2);

// ─── Structural ───────────────────────────────────────────
console.log('\n=== Adapter ===');
const adapter = new LegacyLoggerAdapter();
adapter.log('Повідомлення через адаптер');

console.log('\n=== Facade ===');
const computer = new ComputerFacade();
computer.turnOn();

console.log('\n=== Decorator ===');
let coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
coffee = new VanillaDecorator(coffee);
console.log(`${coffee.description()} => $${coffee.cost()}`);

// ─── Behavioral ───────────────────────────────────────────
console.log('\n=== Strategy ===');
const checkout = new Checkout(new CashPayment());
checkout.pay(100);
checkout.setStrategy(new CardPayment());
checkout.pay(200);
checkout.setStrategy(new CryptoPayment());
checkout.pay(350);

console.log('\n=== Observer ===');
const emitter = new EventEmitter();
const emailObs = new EmailObserver();
const logObs = new LogObserver();
emitter.subscribe(emailObs);
emitter.subscribe(logObs);
emitter.notify('order.created', 'Замовлення #42');
emitter.unsubscribe(emailObs);
emitter.notify('order.shipped', 'Замовлення #42 відправлено');
