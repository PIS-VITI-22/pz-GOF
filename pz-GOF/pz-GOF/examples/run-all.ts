import { Singleton } from "../src/creational/singleton";
import { TransportFactory } from "../src/creational/factory-method";
import { Adapter } from "../src/structural/adapter";
import { ComputerFacade } from "../src/structural/facade";
import { Context, Add, Multiply } from "../src/behavioral/strategy";
import { Subject, User } from "../src/behavioral/observer";

console.log("=== GOF DEMO ===");

// Singleton
const s1 = Singleton.getInstance();
const s2 = Singleton.getInstance();
s1.log("Hello");
console.log("Same instance:", s1 === s2);

// Factory
TransportFactory.create("truck").deliver();

// Adapter
const adapter = new Adapter(new (class {
  oldRequest() { return "Legacy data"; }
})());
console.log(adapter.request());

// Facade
new ComputerFacade().startComputer();

// Strategy
const context = new Context(new Add());
console.log("Add:", context.execute(2, 3));
context.setStrategy(new Multiply());
console.log("Multiply:", context.execute(2, 3));

// Observer
const subject = new Subject();
subject.subscribe(new User("Alice"));
subject.subscribe(new User("Bob"));
subject.notify("Hello!");