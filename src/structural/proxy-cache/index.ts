/**
 * Патерн: Proxy
 * Проблема: Додаток робить забагато однакових запитів до повільного зовнішнього API (наприклад, курсу валют).
 * Анти-приклад: Запихання логіки кешування (Map, перевірка timestamp) прямо всередину класу роботи з мережею, порушуючи SRP.
 */

interface CurrencyAPI {
    getRate(currency: string): number;
}

class RealCurrencyAPI implements CurrencyAPI {
    getRate(currency: string): number {
        console.log(`[МЕРЕЖА] Виконання важкого HTTP запиту для ${currency}...`);
        return currency === "USD" ? 38.5 : 42.0; // Імітація відповіді
    }
}

class CachedCurrencyProxy implements CurrencyAPI {
    private realAPI: RealCurrencyAPI;
    private cache: Record<string, number> = {};

    constructor(realAPI: RealCurrencyAPI) {
        this.realAPI = realAPI;
    }

    getRate(currency: string): number {
        if (this.cache[currency] === undefined) {
            // Якщо в кеші немає — звертаємося до реального API і зберігаємо
            this.cache[currency] = this.realAPI.getRate(currency);
        } else {
            console.log(`[КЕШ] Повернення збереженого результату для ${currency}`);
        }
        return this.cache[currency];
    }
}

export function testProxyCache() {
    console.log("--- Proxy (Caching) ---");
    const api = new CachedCurrencyProxy(new RealCurrencyAPI());

    console.log(`Курс: ${api.getRate("USD")}`); // Запит до мережі
    console.log(`Курс: ${api.getRate("USD")}`); // З кешу
    console.log(`Курс: ${api.getRate("EUR")}`); // Запит до мережі
    console.log("");
}