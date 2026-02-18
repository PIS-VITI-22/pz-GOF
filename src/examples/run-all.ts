import { DatabaseConnection } from "../creational/singleton/database";
import { LeaveReportFactory, DutyChangeReportFactory } from "../creational/factory-method/report-factory";
import { PersonnelAdapter } from "../structural/adapter/legacy-adapter"; // Припустимо, що класи експортовані
import { DutyStartFacade } from "../structural/facade/duty-facade";
import { RosterContext, RandomStrategy, FairStrategy } from "../behavioral/strategy/roster-strategy";
import { DutyRosterPublisher, CadetSubscriber, OfficerSubscriber } from "../behavioral/observer/notifications";

// --- Helper class for Adapter Demo ---
class OldPersonnelSystem {
    public getSoldierDataCSV(): string { return "101;Petrenko;Sergeant"; }
}
// -------------------------------------

console.log("=========================================");
console.log("    DEMO: GOF PATTERNS (Military App)    ");
console.log("=========================================\n");

// 1. Singleton
console.log("--- 1. CREATIONAL: Singleton ---");
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
db1.query("SELECT * FROM soldiers");
console.log(`Чи db1 та db2 це один і той самий об'єкт? ${db1 === db2}\n`);

// 2. Factory Method
console.log("--- 2. CREATIONAL: Factory Method ---");
const factory1 = new LeaveReportFactory();
factory1.printReport();
const factory2 = new DutyChangeReportFactory();
factory2.printReport();
console.log("");

// 3. Adapter
console.log("--- 3. STRUCTURAL: Adapter ---");
const legacySystem = new OldPersonnelSystem();
const adapter = new PersonnelAdapter(legacySystem);
const soldier = adapter.getSoldier();
console.log("Адаптований об'єкт:", soldier);
console.log("");

// 4. Facade
console.log("--- 4. STRUCTURAL: Facade ---");
const dutyFacade = new DutyStartFacade();
dutyFacade.startDutyShift("Курсант Іваненко");

// 5. Strategy
console.log("--- 5. BEHAVIORAL: Strategy ---");
const soldiers = ["Іваненко", "Петренко", "Сидоренко"];
const roster = new RosterContext(new RandomStrategy());
roster.createRoster(soldiers);

roster.setStrategy(new FairStrategy()); // Зміна алгоритму на льоту
roster.createRoster(soldiers);
console.log("");

// 6. Observer
console.log("--- 6. BEHAVIORAL: Observer ---");
const rosterPublisher = new DutyRosterPublisher();
const cadet = new CadetSubscriber("К-т Петренко");
const commander = new OfficerSubscriber();

rosterPublisher.subscribe(cadet);
rosterPublisher.subscribe(commander);

rosterPublisher.setRosterStatus("ЗАТВЕРДЖЕНО");