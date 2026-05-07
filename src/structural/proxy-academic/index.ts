/**
 * Патерн: Proxy
 * Приклад: Кешування навчальних матеріалів
 * Проблема: Завантаження важких матеріалів (наприклад, конспектів з розподілених обчислень) займає багато часу та трафіку.
 * Анти-приклад: Вбудовування логіки кешування безпосередньо в клас роботи з базою даних університету.
 */

interface AcademicPortal {
    downloadMaterial(subject: string): string;
}

class RealUniversityDatabase implements AcademicPortal {
    downloadMaterial(subject: string): string {
        console.log(`[Мережа] Завантаження важкого PDF файлу для: ${subject}... (Займає 5 секунд)`);
        return `[Вміст лекцій з ${subject}]`;
    }
}

class CachedPortalProxy implements AcademicPortal {
    private realDatabase: RealUniversityDatabase;
    private cache: Map<string, string> = new Map();

    constructor(realDatabase: RealUniversityDatabase) {
        this.realDatabase = realDatabase;
    }

    downloadMaterial(subject: string): string {
        if (!this.cache.has(subject)) {
            const data = this.realDatabase.downloadMaterial(subject);
            this.cache.set(subject, data);
        } else {
            console.log(`[Кеш] Швидке повернення збережених даних для: ${subject}`);
        }
        return this.cache.get(subject)!;
    }
}

export function testProxyAcademic() {
    console.log("--- Proxy (Academic Portal Caching) ---");
    const portal = new CachedPortalProxy(new RealUniversityDatabase());

    portal.downloadMaterial("Технології розподілених обчислень");
    portal.downloadMaterial("Вступ до кібербезпеки");
    portal.downloadMaterial("Технології розподілених обчислень"); // Зробить запит до кешу
    console.log("");
}