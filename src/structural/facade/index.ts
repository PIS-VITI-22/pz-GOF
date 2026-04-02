// Проблема: Складна взаємодія з великою кількістю класів підсистеми.
// Рішення: Надання простого уніфікованого інтерфейсу до складної підсистеми.

class CPU {
    freeze() { console.log("CPU: Заморозка..."); }
    jump(position: number) { console.log(`CPU: Стрибок на позицію ${position}...`); }
    execute() { console.log("CPU: Виконання..."); }
}

class Memory {
    load(position: number, data: string) { console.log(`Memory: Завантаження даних '${data}' на позицію ${position}...`); }
}

class HardDrive {
    read(lba: number, size: number): string { return "OS_DATA"; }
}

export class ComputerFacade {
    private cpu = new CPU();
    private memory = new Memory();
    private hardDrive = new HardDrive();

    start() {
        console.log("--- Запуск комп'ютера ---");
        this.cpu.freeze();
        this.memory.load(0, this.hardDrive.read(0, 1024));
        this.cpu.jump(0);
        this.cpu.execute();
        console.log("--- Комп'ютер готовий до роботи ---");
    }
}