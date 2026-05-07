/**
 * Патерн: Adapter
 * Проблема: Сучасний агрегатор Busfor очікує єдиного формату даних для побудови маршрутів (наприклад, Київ - Дніпро). Старий перевізник має зовсім інший API.
 * Анти-приклад: Переписування ядра агрегатора під кожного нового перевізника, порушуючи Open-Closed Principle.
 */

// Сучасний інтерфейс агрегатора
interface BusAggregatorAPI {
    searchRoute(from: string, to: string, date: string): void;
}

// Застаріле API перевізника (Legacy)
class LegacyVIPExpressAPI {
    public getTimetable(cityCode1: number, cityCode2: number): void {
        console.log(`[VIP Express Legacy] Рейси між кодами ${cityCode1} та ${cityCode2} знайдено.`);
    }
}

// Адаптер
class VIPExpressAdapter implements BusAggregatorAPI {
    private legacyAPI: LegacyVIPExpressAPI;
    private cityCodes: Record<string, number> = {
        "Київ": 101,
        "Дніпро": 205
    };

    constructor(legacyAPI: LegacyVIPExpressAPI) {
        this.legacyAPI = legacyAPI;
    }

    searchRoute(from: string, to: string, date: string): void {
        console.log(`[Adapter] Перетворення маршруту ${from} -> ${to} у внутрішні коди...`);
        const codeFrom = this.cityCodes[from] || 0;
        const codeTo = this.cityCodes[to] || 0;

        this.legacyAPI.getTimetable(codeFrom, codeTo);
    }
}

export function testAdapterLogistics() {
    console.log("--- Adapter (Bus Logistics) ---");
    const legacyAPI = new LegacyVIPExpressAPI();
    const busforPlatform: BusAggregatorAPI = new VIPExpressAdapter(legacyAPI);

    busforPlatform.searchRoute("Київ", "Дніпро", "2026-05-10");
    console.log("");
}