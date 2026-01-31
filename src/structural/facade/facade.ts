/**
 * Facade Pattern
 * 
 * Проблема: Складна система з багатьма взаємопов'язаними компонентами
 * Рішення: Фасад надає простий, уніфікований інтерфейс до складної підсистеми
 */

// Складні підсистеми
export class DatabaseService {
  connect(): void {
    console.log("📊 Підключення до БД...");
  }

  query(sql: string): any {
    console.log(`📝 Виконання запиту: ${sql.substring(0, 30)}...`);
    return { success: true, data: [] };
  }

  disconnect(): void {
    console.log("📊 Від'єднання від БД");
  }
}

export class CacheService {
  set(key: string, value: any): void {
    console.log(`💾 Кеш: збереження ${key}`);
  }

  get(key: string): any {
    console.log(`💾 Кеш: отримання ${key}`);
    return null;
  }

  clear(): void {
    console.log("💾 Кеш: очищення");
  }
}

export class LogService {
  log(message: string): void {
    console.log(`📋 Логування: ${message}`);
  }

  error(message: string): void {
    console.log(`❌ Помилка: ${message}`);
  }
}

export class AuthenticationService {
  authenticate(user: string, password: string): boolean {
    console.log(`🔐 Автентифікація користувача: ${user}`);
    return true;
  }

  authorize(user: string): boolean {
    console.log(`🔐 Авторизація користувача: ${user}`);
    return true;
  }
}

// ФАСАД - простий інтерфейс
export class ApplicationFacade {
  private db: DatabaseService;
  private cache: CacheService;
  private log: LogService;
  private auth: AuthenticationService;

  constructor() {
    this.db = new DatabaseService();
    this.cache = new CacheService();
    this.log = new LogService();
    this.auth = new AuthenticationService();
  }

  // Користувач викликає лише один метод
  getUserData(userId: string, username: string, password: string): any {
    try {
      this.log.log(`Запит даних користувача: ${userId}`);

      // Перевірка кеша
      const cached = this.cache.get(`user:${userId}`);
      if (cached) {
        return cached;
      }

      // Аутентифікація
      if (!this.auth.authenticate(username, password)) {
        this.log.error("Не вдалося аутентифікуватися");
        return null;
      }

      // Авторизація
      if (!this.auth.authorize(username)) {
        this.log.error("Не вдалося авторизуватися");
        return null;
      }

      // Підключення до БД
      this.db.connect();

      // Запит даних
      const data = this.db.query(`SELECT * FROM users WHERE id = ${userId}`);

      // Зберігання в кеш
      this.cache.set(`user:${userId}`, data);

      // Від'єднання від БД
      this.db.disconnect();

      this.log.log("Дані користувача успішно отримані");
      return data;
    } catch (error) {
      this.log.error("Помилка при отриманні даних користувача");
      return null;
    }
  }

  clearCache(): void {
    this.cache.clear();
  }
}
