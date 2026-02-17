import { Logger } from "../src/creational/factory-method/Logistics";
import { LightningCable, LightningToUSBCAdapter } from "../src/structural/adapter/ConnectorAdapter";
import { HomeTheaterFacade } from "../src/structural/facade/HomeTheaterFacade";
import { ShoppingCart, CreditCardPayment, PayPalPayment } from "../src/behavioral/strategy/PaymentStrategy";
import { NewsAgency, NewsSubscriber } from "../src/behavioral/observer/NewsAgency";
import { RoadLogistics, SeaLogistics } from "../src/creational/factory-method/Logistics";

console.log("=== DESIGN PATTERNS DEMO ===\n");

console.log("--- Singleton ---");
const logger1 = Logger.getInstance();
logger1.log("System started");

console.log("\n--- Factory Method ---");
new RoadLogistics().planDelivery();
new SeaLogistics().planDelivery();

console.log("\n--- Adapter ---");
const adapter = new LightningToUSBCAdapter(new LightningCable());
adapter.chargeWithUSBC();

console.log("\n--- Facade ---");
new HomeTheaterFacade().watchMovie("Inception");

console.log("\n--- Strategy ---");
const cart = new ShoppingCart(new CreditCardPayment());
cart.checkout(100);
cart.setPaymentStrategy(new PayPalPayment());
cart.checkout(250);

console.log("\n--- Observer ---");
const agency = new NewsAgency();
agency.attach(new NewsSubscriber("Alice"));
agency.notify("TypeScript is awesome!");