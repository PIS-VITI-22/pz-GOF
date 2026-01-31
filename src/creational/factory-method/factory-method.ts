/**
 * Factory Method Pattern
 * 
 * Проблема: Коли класс не знає заздалегідь, які об'єкти йому потрібно створювати
 * Рішення: Делегує створення об'єктів спеціалізованим методам в підклассах
 */

// Інтерфейс продукту
export interface Transport {
  deliver(): void;
}

// Конкретні продукти
export class Truck implements Transport {
  deliver(): void {
    console.log("🚚 Доставка наземним транспортом (вантажівка)");
  }
}

export class Ship implements Transport {
  deliver(): void {
    console.log("🚢 Доставка морським транспортом (корабель)");
  }
}

export class Plane implements Transport {
  deliver(): void {
    console.log("✈️ Доставка авіатранспортом (літак)");
  }
}

// Abstract Creator
export abstract class LogisticsCompany {
  abstract createTransport(): Transport;

  planDelivery(): void {
    const transport = this.createTransport();
    console.log("📋 Планування доставки...");
    transport.deliver();
  }
}

// Concrete Creators
export class RoadLogistics extends LogisticsCompany {
  createTransport(): Transport {
    return new Truck();
  }
}

export class SeaLogistics extends LogisticsCompany {
  createTransport(): Transport {
    return new Ship();
  }
}

export class AirLogistics extends LogisticsCompany {
  createTransport(): Transport {
    return new Plane();
  }
}
