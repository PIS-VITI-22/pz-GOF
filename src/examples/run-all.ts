import { testBuilderSQL } from "../creational/builder-sql";
import { testPrototypeUI } from "../creational/prototype-ui";
import { testAdapterCloud } from "../structural/adapter-cloud";
import { testProxyCache } from "../structural/proxy-cache";
import { testIterator } from "../behavioral/iterator";
import { testVisitor } from "../behavioral/visitor";

console.log("==========================================");
console.log("Демонстрація GOF Патернів Проєктування");
console.log("==========================================\n");

// Creational
testBuilderSQL();
testPrototypeUI();

// Structural
testAdapterCloud();
testProxyCache();

// Behavioral
testIterator();
testVisitor();

console.log("==========================================");
console.log("Демонстрацію успішно завершено.");
console.log("==========================================");