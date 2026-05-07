import { testFactoryMethodHardware } from "../creational/factory-method-hardware";
import { testSingletonAudit } from "../creational/singleton-audit";
import { testAdapterLogistics } from "../structural/adapter-logistics";
import { testDecoratorAutomotive } from "../structural/decorator-automotive";
import { testObserverInfrastructure } from "../behavioral/observer-infrastructure";
import { testStrategyFitness } from "../behavioral/strategy-fitness";

console.log("==================================================");
console.log("Демонстрація GOF Патернів");
console.log("Спеціалізовані Інженерні Сценарії");
console.log("==================================================\n");

// Creational
testFactoryMethodHardware();
testSingletonAudit();

// Structural
testAdapterLogistics();
testDecoratorAutomotive();

// Behavioral
testObserverInfrastructure();
testStrategyFitness();

console.log("==================================================");
console.log("Демонстрацію успішно завершено.");
console.log("==================================================");