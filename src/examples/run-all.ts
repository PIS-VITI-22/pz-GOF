import { testFactoryMethodUI } from "../creational/factory-method-ui";
import { testAbstractFactoryFurniture } from "../creational/abstract-factory-furniture";
import { testFlyweight } from "../structural/flyweight";
import { testDecoratorCoffee } from "../structural/decorator-coffee";
import { testMediator } from "../behavioral/mediator";
import { testMemento } from "../behavioral/memento";

console.log("==========================================");
console.log("Демонстрація GOF Патернів Проєктування");
console.log("==========================================\n");

// Creational
testFactoryMethodUI();
testAbstractFactoryFurniture();

// Structural
testFlyweight();
testDecoratorCoffee();

// Behavioral
testMediator();
testMemento();

console.log("==========================================");
console.log("Демонстрацію успішно завершено.");
console.log("==========================================");