// Singleton — гарантує що клас має лише один екземпляр

class AppLogger {
  private static instance: AppLogger;
  private logs: string[] = [];

  private constructor() {}

  static getInstance(): AppLogger {
    if (!AppLogger.instance) {
      AppLogger.instance = new AppLogger();
    }
    return AppLogger.instance;
  }

  log(message: string): void {
    const entry = `[LOG] ${message}`;
    this.logs.push(entry);
    console.log(entry);
  }

  getLogs(): string[] {
    return [...this.logs];
  }
}

export { AppLogger };
