/**
 * Патерн: Observer
 * Проблема: Потрібно миттєво реагувати на зміну статусу домену (наприклад, sh-projects.com) або закінчення SSL.
 * Анти-приклад: Адміністратор постійно оновлює сторінку або скрипт кожну хвилину перевіряє БД.
 */

interface AdminObserver {
    notify(domain: string, status: string): void;
}

class DomainMonitor {
    private observers: AdminObserver[] = [];
    private domainName: string;
    private currentStatus: string = "OK";

    constructor(domainName: string) {
        this.domainName = domainName;
    }

    addObserver(observer: AdminObserver): void { this.observers.push(observer); }

    setStatus(newStatus: string): void {
        console.log(`[Моніторинг] Статус домену ${this.domainName} змінився на: ${newStatus}`);
        this.currentStatus = newStatus;
        this.notifyAll();
    }

    private notifyAll(): void {
        for (const obs of this.observers) {
            obs.notify(this.domainName, this.currentStatus);
        }
    }
}

class TelegramAlertBot implements AdminObserver {
    notify(domain: string, status: string): void {
        console.log(`[Telegram Bot] 🚨 Увага! Домен ${domain} змінив статус на: ${status}`);
    }
}

class EmailLogger implements AdminObserver {
    notify(domain: string, status: string): void {
        console.log(`[Email] Відправка звіту про статус ${status} для ${domain} на пошту адміна.`);
    }
}

export function testObserverInfrastructure() {
    console.log("--- Observer (Web Infra Monitoring) ---");
    const domain = new DomainMonitor("sh-projects.com");

    domain.addObserver(new TelegramAlertBot());
    domain.addObserver(new EmailLogger());

    domain.setStatus("SSL Expired");
    console.log("");
}