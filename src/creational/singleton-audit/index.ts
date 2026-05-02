/**
 * Патерн: Singleton (Одинак - Приклад: Кібербезпековий Аудит-логер)
 * Проблема: Події безпеки (входи, помилки авторизації, блокування) повинні записуватися в єдиний, захищений від підміни журнал.
 * Анти-приклад: Створення нових екземплярів логера в кожному модулі системи, що призводить до втрати хронології подій та конфліктів доступу до файлу логів.
 */

class SecurityAuditLog {
    private static instance: SecurityAuditLog;
    private logEntries: string[] = [];

    private constructor() {
        console.log("[Кібербезпека] Ініціалізація захищеного журналу аудиту...");
    }

    public static getInstance(): SecurityAuditLog {
        if (!SecurityAuditLog.instance) {
            SecurityAuditLog.instance = new SecurityAuditLog();
        }
        return SecurityAuditLog.instance;
    }

    public recordEvent(event: string, severity: 'INFO' | 'WARNING' | 'CRITICAL'): void {
        const timestamp = new Date().toISOString();
        const entry = `[${timestamp}] [${severity}] ${event}`;
        this.logEntries.push(entry);
        console.log(`Аудит: ${entry}`);
    }

    public exportLogs(): string[] {
        return [...this.logEntries];
    }
}

export function testSingletonAudit() {
    console.log("--- Singleton (Cybersecurity Audit) ---");
    const authModule = SecurityAuditLog.getInstance();
    const firewallModule = SecurityAuditLog.getInstance();

    authModule.recordEvent("Успішний вхід адміністратора", "INFO");
    firewallModule.recordEvent("Блокування підозрілого IP", "CRITICAL");

    console.log(`[Система] Логери ідентичні? ${authModule === firewallModule}\n`);
}