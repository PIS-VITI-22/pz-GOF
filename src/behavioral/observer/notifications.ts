import { RosterContext } from "../strategy/roster-strategy";

interface Observer {
    update(status: string): void;
}

// Суб'єкт (Те, за чим стежать)
export class DutyRosterPublisher {
    private observers: Observer[] = [];

    public subscribe(observer: Observer) {
        this.observers.push(observer);
    }

    public setRosterStatus(status: string) {
        console.log(`\n🔔 СТАТУС ГРАФІКУ ЗМІНЕНО НА: ${status}`);
        this.notifyAll(status);
    }

    private notifyAll(status: string) {
        this.observers.forEach(obs => obs.update(status));
    }

}
console.log("=== ПАТЕРН СПОСТЕРІГАЧ (Observer) ===");


// Конкретні спостерігачі
export class CadetSubscriber implements Observer {
    constructor(private name: string) {}
    update(status: string): void {
        console.log(`📱 Telegram бот (${this.name}): Отримав сповіщення - графік ${status}`);
    }
}

export class OfficerSubscriber implements Observer {
    update(status: string): void {
        console.log(`📧 Email (Командир): Графік ${status}. Перевірити особовий склад.`);
    }
}
const dutyRoster = new DutyRosterPublisher();
const cadetBot = new CadetSubscriber("CadetBot");
const officerEmail = new OfficerSubscriber();
dutyRoster.subscribe(cadetBot);
dutyRoster.subscribe(officerEmail);
dutyRoster.setRosterStatus("ОНОВЛЕНО");
//dutyRoster.notifyAll("ПЕРЕГЛЯНУТО");