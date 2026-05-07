// Adapter — дозволяє несумісним інтерфейсам працювати разом

interface ILogger {
  log(message: string): void;
}

// Зовнішня бібліотека з іншим інтерфейсом
class LegacyLogger {
  writeLog(level: string, text: string): void {
    console.log(`[Legacy][${level}] ${text}`);
  }
}

// Адаптер — обгортає LegacyLogger і реалізує ILogger
class LegacyLoggerAdapter implements ILogger {
  private legacy = new LegacyLogger();

  log(message: string): void {
    this.legacy.writeLog('INFO', message);
  }
}

export { ILogger, LegacyLogger, LegacyLoggerAdapter };
