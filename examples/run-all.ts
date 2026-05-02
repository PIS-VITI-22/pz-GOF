import { testAbstractFactoryAI } from "../src/creational/abstract-factory-ai";
import { testPrototypeCybersecurity } from "../src/creational/prototype-cybersecurity";
import { testCompositeInfrastructure } from "../src/structural/composite-infrastructure";
import { testProxyAcademic } from "../src/structural/proxy-academic";
import { testCommandPower } from "../src/behavioral/command-power";
import { testTemplateMethodML } from "../src/behavioral/template-method-ml";

console.log("==================================================");
console.log("Демонстрація GOF Патернів Проєктування");
console.log("==================================================\n");

// Creational
testAbstractFactoryAI();
testPrototypeCybersecurity();

// Structural
testCompositeInfrastructure();
testProxyAcademic();

// Behavioral
testCommandPower();
testTemplateMethodML();

console.log("==================================================");
console.log("Демонстрацію успішно завершено.");
console.log("==================================================");