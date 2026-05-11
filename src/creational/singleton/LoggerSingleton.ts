export class LoggerSingleton {
    private static instance: LoggerSingleton | null = null;
    private logs: string[] = [];

    private constructor() { }

    static getInstance(): LoggerSingleton {
        if (!LoggerSingleton.instance) {
            LoggerSingleton.instance = new LoggerSingleton();
        }
        return LoggerSingleton.instance;
    }

    log(message: string): void {
        const entry = `[LoggerSingleton] ${message}`;
        this.logs.push(entry);
        console.log(entry);
    }

    getHistory(): string[] {
        return [...this.logs];
    }
}

export function runSingletonDemo(): void {
    const loggerA = LoggerSingleton.getInstance();
    const loggerB = LoggerSingleton.getInstance();

    loggerA.log('First message');
    loggerB.log('Second message');

    console.log('Same instance:', loggerA === loggerB);
    console.log('History:', loggerA.getHistory());
}
