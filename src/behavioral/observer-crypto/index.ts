/**
 * Патерн: Observer
 * Проблема: Торгові боти та мобільні додатки повинні миттєво реагувати на зміну ціни Bitcoin на біржі.
 * Анти-приклад: Кожен бот робить запит (Polling) до біржі кожну секунду (`while(true) { getPrice() }`), перевантажуючи сервери бази даних біржі.
 */

interface Observer {
    update(price: number): void;
}

// Суб'єкт (Видавець)
class CryptoExchange {
    private observers: Observer[] = [];
    private btcPrice: number = 0;

    subscribe(observer: Observer): void { this.observers.push(observer); }
    unsubscribe(observer: Observer): void {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    setPrice(price: number): void {
        console.log(`[Біржа] Ціна BTC змінилась на $${price}`);
        this.btcPrice = price;
        this.notifyObservers();
    }

    private notifyObservers(): void {
        for (const obs of this.observers) {
            obs.update(this.btcPrice);
        }
    }
}

class TradingBot implements Observer {
    constructor(private name: string, private sellThreshold: number) {}

    update(price: number): void {
        if (price > this.sellThreshold) {
            console.log(`Бот '${this.name}': Ціна $${price} вища за поріг! Продаю активи!`);
        } else {
            console.log(`Бот '${this.name}': Ціна $${price}. Режим очікування.`);
        }
    }
}

export function testObserverCrypto() {
    console.log("--- Observer (Crypto Exchange) ---");
    const binance = new CryptoExchange();

    const bot1 = new TradingBot("Агресивний", 65000);
    const bot2 = new TradingBot("Обережний", 70000);

    binance.subscribe(bot1);
    binance.subscribe(bot2);

    binance.setPrice(62000);
    console.log("---");
    binance.setPrice(66000);
    console.log("");
}