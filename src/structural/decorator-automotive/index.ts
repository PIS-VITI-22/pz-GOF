/**
 * Патерн: Decorator
 * Проблема: До базового функціоналу автомобіля потрібно динамічно додавати різні опції (антизапотіваюча плівка, реле для лінз), не створюючи сотні підкласів.
 * Анти-приклад: Створення класу `CarWithAntiFogFilmAndRelayLenses`, який дублює логіку базового авто.
 */

interface Vehicle {
    getDescription(): string;
    getCost(): number;
}

class BaseCar implements Vehicle {
    getDescription(): string { return "Базовий автомобіль"; }
    getCost(): number { return 150000; }
}

abstract class VehicleTuningDecorator implements Vehicle {
    constructor(protected vehicle: Vehicle) {}
    getDescription(): string { return this.vehicle.getDescription(); }
    getCost(): number { return this.vehicle.getCost(); }
}

class AntiFogFilmDecorator extends VehicleTuningDecorator {
    getDescription(): string { return super.getDescription() + " + Антизапотіваюча плівка"; }
    getCost(): number { return super.getCost() + 500; }
}

class LensRelayDecorator extends VehicleTuningDecorator {
    getDescription(): string { return super.getDescription() + " + Релейна проводка для лінз"; }
    getCost(): number { return super.getCost() + 1200; }
}

export function testDecoratorAutomotive() {
    console.log("--- Decorator (Automotive Tuning) ---");
    let myCar: Vehicle = new BaseCar();

    // Додаємо модифікації
    myCar = new AntiFogFilmDecorator(myCar);
    myCar = new LensRelayDecorator(myCar);

    console.log(`Конфігурація: ${myCar.getDescription()}`);
    console.log(`Загальна вартість: ${myCar.getCost()} грн\n`);
}