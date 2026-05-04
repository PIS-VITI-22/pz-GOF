import { RoadLogistics } from "../src/creational/factory-method";
import { Singleton } from "../src/creational/singleton";
import { Context, Add } from "../src/behavioral/strategy";
import { Subject, User } from "../src/behavioral/observer";

// Factory
new RoadLogistics().planDelivery();

// Singleton
Singleton.getInstance().log();

// Strategy
console.log(new Context(new Add()).run(2, 3));

// Observer
const subject = new Subject();
subject.subscribe(new User("Дмитро"));
subject.notify("Привіт!");

// Adapter
import { OldAPI, Adapter } from "../src/structural/adapter";
const adapter = new Adapter(new OldAPI());
console.log(adapter.request());

// Decorator
import { SimpleCoffee, MilkDecorator } from "../src/structural/decorator";
const coffee = new MilkDecorator(new SimpleCoffee());
console.log("Ціна кави:", coffee.cost());