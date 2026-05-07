/**
 * Патерн: Singleton
 * Проблема: Програма має читати налаштування (з файлу .env або JSON), і ми не хочемо парсити файл при кожному зверненні до бази даних чи API.
 * Анти-приклад: Виклик `fs.readFileSync('config.json')` у кожному класі, що сповільнює роботу і споживає зайву пам'ять.
 */

class ConfigManager {
    private static instance: ConfigManager;
    private settings: Map<string, string> = new Map();

    private constructor() {
        // Імітація дорогого читання файлу налаштувань
        console.log("[ConfigManager] Ініціалізація та читання конфігураційного файлу...");
        this.settings.set("DB_HOST", "localhost");
        this.settings.set("DB_PORT", "5432");
        this.settings.set("API_KEY", "secret-key-123");
    }

    public static getInstance(): ConfigManager {
        if (!ConfigManager.instance) {
            ConfigManager.instance = new ConfigManager();
        }
        return ConfigManager.instance;
    }

    public get(key: string): string {
        return this.settings.get(key) || "";
    }
}

export function testSingletonConfig() {
    console.log("--- Singleton (Configuration Manager) ---");
    const dbModule = ConfigManager.getInstance();
    console.log(`Підключення до БД на порту: ${dbModule.get("DB_PORT")}`);

    const apiModule = ConfigManager.getInstance();
    console.log(`Використання API ключа: ${apiModule.get("API_KEY")}`);

    console.log(`Чи це один і той самий об'єкт? ${dbModule === apiModule}\n`);
}