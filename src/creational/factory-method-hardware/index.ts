/**
 * Патерн: Factory Method
 * Проблема: Система управління розумним будинком повинна підключати різні типи зарядних станцій залежно від поточних потреб, не знаючи заздалегідь конкретних класів пристроїв.
 * Анти-приклад: Жорстко прописані умови `if (need == "high") new Delta3() else new River2()` по всьому коду управління живленням.
 */

interface PowerStation {
    providePower(): void;
    getCapacity(): string;
}

class EcoFlowDelta3 implements PowerStation {
    providePower(): void { console.log("Віддача енергії: 1500W (Забезпечення будинку)"); }
    getCapacity(): string { return "1024 Wh"; }
}

class EcoFlowRiver2Max implements PowerStation {
    providePower(): void { console.log("Віддача енергії: 500W (Резерв для ноутбука та роутера)"); }
    getCapacity(): string { return "512 Wh"; }
}

abstract class PowerManager {
    public abstract createStation(): PowerStation;

    public activateBackupPlan(): void {
        const station = this.createStation();
        console.log(`[Живлення] Активовано резерв. Ємність: ${station.getCapacity()}`);
        station.providePower();
    }
}

class HomeOutageManager extends PowerManager {
    public createStation(): PowerStation { return new EcoFlowDelta3(); }
}

class TravelPowerManager extends PowerManager {
    public createStation(): PowerStation { return new EcoFlowRiver2Max(); }
}

export function testFactoryMethodHardware() {
    console.log("--- Factory Method (Hardware Power Management) ---");
    const homeManager = new HomeOutageManager();
    homeManager.activateBackupPlan();

    const travelManager = new TravelPowerManager();
    travelManager.activateBackupPlan();
    console.log("");
}