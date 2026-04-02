// Проблема: Несумісність інтерфейсів різних класів.
// Рішення: Створення класу-обгортки, який перетворює інтерфейс одного класу на інтерфейс, очікуваний клієнтом.

class EuropeanSocket {
    getVoltage(): number {
        return 220;
    }
}

interface USASocket {
    provide110V(): number;
}

export class SocketAdapter implements USASocket {
    private europeanSocket: EuropeanSocket;

    constructor(europeanSocket: EuropeanSocket) {
        this.europeanSocket = europeanSocket;
    }

    provide110V(): number {
        const voltage = this.europeanSocket.getVoltage();
        console.log(`Адаптер конвертує ${voltage}V у 110V`);
        return 110;
    }
}