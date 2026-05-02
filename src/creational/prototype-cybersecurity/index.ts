/**
 * Патерн: Prototype
 * Приклад: Сигнатури загроз для фаєрвола
 * Проблема: Створення складного правила безпеки (з десятком параметрів та регулярних виразів) "з нуля" займає час і ресурси компілятора.
 * Анти-приклад: Ручне перенесення полів `rule2.port = rule1.port; rule2.ip = rule1.ip;` замість нормального копіювання об'єкта.
 */

interface SecurityRule {
    clone(): SecurityRule;
    applyRule(): void;
}

class FirewallSignature implements SecurityRule {
    constructor(
        public protocol: string,
        public port: number,
        public action: 'ALLOW' | 'DENY',
        public description: string
    ) {}

    clone(): this {
        console.log(`[Фаєрвол] Клонування правила: ${this.description}`);
        return Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    }

    applyRule(): void {
        console.log(`Правило активне: ${this.action} трафік по ${this.protocol} на порт ${this.port}`);
    }
}

export function testPrototypeCybersecurity() {
    console.log("--- Prototype (Cybersecurity Rules) ---");
    // Створюємо базове складне правило
    const baseBlockRule = new FirewallSignature("TCP", 80, "DENY", "Блокування підозрілого HTTP");

    // Клонуємо його для іншого порту (HTTPS), не створюючи об'єкт з нуля
    const httpsBlockRule = baseBlockRule.clone();
    httpsBlockRule.port = 443;
    httpsBlockRule.description = "Блокування підозрілого HTTPS";

    baseBlockRule.applyRule();
    httpsBlockRule.applyRule();
    console.log("");
}