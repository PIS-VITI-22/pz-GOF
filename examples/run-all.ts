import { Database } from "../src/creational/singleton.js";
import { ScannerAdapter } from "../src/structural/adapter.js";
import { Navigator, RoadRoute, PublicTransportRoute } from "../src/behavioral/strategy.js";

console.log("=== ТЕСТ ПАТЕРНІВ (ВІДНОВЛЕНО) ===\n");

Database.getInstance().query("SELECT *");
console.log(new ScannerAdapter().scan());

const nav = new Navigator(new RoadRoute());
nav.build("Дім", "Університет");
nav.setStrategy(new PublicTransportRoute());
nav.build("Дім", "Університет");