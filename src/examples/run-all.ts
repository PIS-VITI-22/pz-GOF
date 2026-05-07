import { testSingletonConfig } from "../creational/singleton-config";
import { testAbstractFactoryTheme } from "../creational/abstract-factory-theme";
import { testFacadeVideo } from "../structural/facade-video";
import { testDecoratorCrypto } from "../structural/decorator-crypto";
import { testInterpreter } from "../behavioral/interpreter";
import { testObserverCrypto } from "../behavioral/observer-crypto";

console.log("==========================================");
console.log("Демонстрація GOF Патернів");
console.log("==========================================\n");

// Creational
testSingletonConfig();
testAbstractFactoryTheme();

// Structural
testFacadeVideo();
testDecoratorCrypto();

// Behavioral
testInterpreter();
testObserverCrypto();

console.log("==========================================");
console.log("Демонстрацію завершено.");
console.log("==========================================");