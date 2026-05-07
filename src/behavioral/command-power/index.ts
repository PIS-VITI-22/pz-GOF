/**
 * Патерн: Command
 * Приклад: Керування портативною зарядною станцією
 * Проблема: Мобільний додаток відправляє команди станції, але ми хочемо зберігати історію натискань або мати можливість скасувати дію.
 * Анти-приклад: Кнопки додатку прямо викликають методи `station.turnOnAC()`, роблячи реалізацію історії (Undo) надзвичайно складною.
 */

interface Command {
    execute(): void;
    undo(): void;
}

// Одержувач команди (Receiver)
class PortablePowerStation {
    turnOnAC() { console.log("[Станція] Змінний струм (220V) УВІМКНЕНО."); }
    turnOffAC() { console.log("[Станція] Змінний струм (220V) ВИМКНЕНО."); }
    turnOnUSB() { console.log("[Станція] USB-порти УВІМКНЕНО."); }
    turnOffUSB() { console.log("[Станція] USB-порти ВИМКНЕНО."); }
}

class ToggleACCommand implements Command {
    constructor(private station: PortablePowerStation) {}
    execute(): void { this.station.turnOnAC(); }
    undo(): void { this.station.turnOffAC(); }
}

class ToggleUSBCommand implements Command {
    constructor(private station: PortablePowerStation) {}
    execute(): void { this.station.turnOnUSB(); }
    undo(): void { this.station.turnOffUSB(); }
}

// Ініціатор (Invoker)
class RemoteControlApp {
    private history: Command[] = [];

    executeCommand(cmd: Command): void {
        cmd.execute();
        this.history.push(cmd);
    }

    undoLastCommand(): void {
        const cmd = this.history.pop();
        if (cmd) {
            console.log("Скасування останньої дії...");
            cmd.undo();
        }
    }
}

export function testCommandPower() {
    console.log("--- Command (Portable Station Control) ---");
    const ecoflow = new PortablePowerStation();
    const app = new RemoteControlApp();

    app.executeCommand(new ToggleACCommand(ecoflow));
    app.executeCommand(new ToggleUSBCommand(ecoflow));
    app.undoLastCommand(); // Вимкне USB
    console.log("");
}