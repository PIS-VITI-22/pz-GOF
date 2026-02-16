// Singleton Pattern
// Гарантує, що клас має лише один екземпляр і надає глобальну точку доступу

class Logger {
  private static instance: Logger;
  private logs: string[] = [];
  private logCount: number = 0;

  // Приватний конструктор запобігає створенню екземплярів ззовні
  private constructor() {
    console.log("🔨 Logger instance created");
  }

  // Публічний статичний метод для отримання єдиного екземпляра
  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log(message: string): void {
    this.logCount++;
    const timestamp = new Date().toISOString();
    const logEntry = `[${this.logCount}] ${timestamp}: ${message}`;
    this.logs.push(logEntry);
    console.log(`📝 ${logEntry}`);
  }

  public getLogs(): string[] {
    return [...this.logs];
  }

  public getLogCount(): number {
    return this.logCount;
  }

  public clearLogs(): void {
    this.logs = [];
    this.logCount = 0;
    console.log("🗑️  Logs cleared");
  }
}

// Демонстрація
export function demoSingleton() {
  console.log("\n=== SINGLETON PATTERN ===");
  console.log("Проблема: Потрібно мати лише один екземпляр класу (наприклад, Logger)\n");

  // Спроба створити logger через getInstance
  console.log("Getting first logger instance:");
  const logger1 = Logger.getInstance();
  logger1.log("First message");

  console.log("\nGetting second logger instance:");
  const logger2 = Logger.getInstance();
  logger2.log("Second message");

  console.log("\nGetting third logger instance:");
  const logger3 = Logger.getInstance();
  logger3.log("Third message");

  // Перевірка, що всі посилання вказують на той самий об'єкт
  console.log("\n🔍 Checking if all instances are the same:");
  console.log(`logger1 === logger2: ${logger1 === logger2}`);
  console.log(`logger2 === logger3: ${logger2 === logger3}`);
  console.log(`logger1 === logger3: ${logger1 === logger3}`);

  // Всі logger мають доступ до тих самих даних
  console.log(`\n📊 Total logs from any instance: ${logger1.getLogCount()}`);
  console.log(`All logs:`);
  logger1.getLogs().forEach((log) => console.log(`  ${log}`));

  console.log("\n✅ Singleton гарантує існування лише одного екземпляра класу");
}