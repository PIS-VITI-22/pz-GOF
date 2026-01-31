/**
 * Приклади запуску всіх реалізованих GOF патернів
 */

console.log("═══════════════════════════════════════════════════════════════════");
console.log("          🎨 ДЕМОНСТРАЦІЯ GOF ПАТЕРНІВ ПРОЄКТУВАННЯ");
console.log("═══════════════════════════════════════════════════════════════════\n");

// ===============================================================================
// 1. ПОРОДЖУВАЛЬНІ ПАТЕРНИ
// ===============================================================================

console.log("📦 1. ПОРОДЖУВАЛЬНІ ПАТЕРНИ\n");

// Factory Method
console.log("─── FACTORY METHOD ───");
import {
  RoadLogistics,
  SeaLogistics,
  AirLogistics,
  LogisticsCompany,
} from "../creational/factory-method/factory-method";

const roadLogistics: LogisticsCompany = new RoadLogistics();
const seaLogistics: LogisticsCompany = new SeaLogistics();
const airLogistics: LogisticsCompany = new AirLogistics();

console.log("Наземна логістика:");
roadLogistics.planDelivery();

console.log("\nМорська логістика:");
seaLogistics.planDelivery();

console.log("\nАвіалогістика:");
airLogistics.planDelivery();

// Builder
console.log("\n\n─── BUILDER ───");
import { ComputerBuilder, ComputerDirector } from "../creational/builder/builder";

const director = new ComputerDirector();
const builder = new ComputerBuilder();

console.log("Побудова ігрового ПК:");
const gamingPC = director.buildGamingPC(builder);
gamingPC.displayInfo();

console.log("\nПобудова офісного ПК:");
const officePC = director.buildOfficePC(new ComputerBuilder());
officePC.displayInfo();

console.log("\nПобудова серверного ПК:");
const serverPC = director.buildServerPC(new ComputerBuilder());
serverPC.displayInfo();

// ===============================================================================
// 2. СТРУКТУРНІ ПАТЕРНИ
// ===============================================================================

console.log("\n\n" + "═".repeat(71) + "\n");
console.log("🏗️ 2. СТРУКТУРНІ ПАТЕРНИ\n");

// Adapter
console.log("─── ADAPTER ───");
import { UniversalMediaPlayer } from "../structural/adapter/adapter";

const mediaPlayer = new UniversalMediaPlayer();
console.log("Відтворення різних форматів через універсальний плеєр:");
mediaPlayer.playMedia("mp3", "song.mp3");
mediaPlayer.playMedia("mp4", "video.mp4");
mediaPlayer.playMedia("vlc", "stream.vlc");

// Facade
console.log("\n\n─── FACADE ───");
import { ApplicationFacade } from "../structural/facade/facade";

const app = new ApplicationFacade();
console.log("Отримання даних користувача (за допомогою фасаду):");
const userData = app.getUserData("123", "john_doe", "password123");

// ===============================================================================
// 3. ПОВЕДІНКОВІ ПАТЕРНИ
// ===============================================================================

console.log("\n\n" + "═".repeat(71) + "\n");
console.log("🎭 3. ПОВЕДІНКОВІ ПАТЕРНИ\n");

// Strategy
console.log("─── STRATEGY ───");
import {
  ShoppingCart,
  CreditCardPayment,
  PayPalPayment,
  CryptocurrencyPayment,
  BankTransferPayment,
} from "../behavioral/strategy/strategy";

const cart = new ShoppingCart();
cart.addItem("Ноутбук", 1200);
cart.addItem("Миш", 50);
cart.addItem("Клавіатура", 150);
cart.displayCart();

console.log("Оплата кредитною карткою:");
cart.setPaymentStrategy(
  new CreditCardPayment("1234-5678-9012-3456", "John Doe")
);
cart.checkout();

console.log("Нові покупки:");
cart.addItem("Монітор 4K", 600);
cart.addItem("Навушники", 200);
cart.displayCart();

console.log("Оплата через PayPal:");
cart.setPaymentStrategy(new PayPalPayment("john@example.com"));
cart.checkout();

console.log("Оплата криптовалютою:");
cart.addItem("SSD диск", 300);
cart.displayCart();
cart.setPaymentStrategy(new CryptocurrencyPayment("1A1z7agoat2YLZW9Qo7R"));
cart.checkout();

console.log("Банківський переказ:");
cart.addItem("Wi-Fi маршрутизатор", 120);
cart.displayCart();
cart.setPaymentStrategy(
  new BankTransferPayment("ПриватБанк", "26209123456789012345")
);
cart.checkout();

// ===============================================================================
// ВИСНОВКИ
// ===============================================================================

console.log("═".repeat(71));
console.log("✅ ДЕМОНСТРАЦІЯ ЗАВЕРШЕНА\n");
console.log("Реалізовані патерни:");
console.log("  Породжувальні: Factory Method, Builder");
console.log("  Структурні:   Adapter, Facade");
console.log("  Поведінкові:  Strategy");
console.log("═".repeat(71));
