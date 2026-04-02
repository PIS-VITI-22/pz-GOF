// Проблема: Створення об'єктів без прив'язки до конкретних класів.
// Рішення: Визначення інтерфейсу для створення об'єкта, але делегування рішення про те, який клас інстанціювати, підкласам.

interface Transport {
    deliver(): void;
}

class Truck implements Transport {
    deliver(): void {
        console.log("Доставка вантажівкою по суші.");
    }
}

class Ship implements Transport {
    deliver(): void {
        console.log("Доставка кораблем по морю.");
    }
}

abstract class Logistics {
    abstract createTransport(): Transport;

    planDelivery(): void {
        const transport = this.createTransport();
        transport.deliver();
    }
}

export class RoadLogistics extends Logistics {
    createTransport(): Transport {
        return new Truck();
    }
}

export class SeaLogistics extends Logistics {
    createTransport(): Transport {
        return new Ship();
    }
}