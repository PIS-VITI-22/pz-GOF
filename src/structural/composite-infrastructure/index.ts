/**
 * Патерн: Composite
 * Приклад: Розрахунок вартості веб-інфраструктури
 * Проблема: Інфраструктура складається з окремих серверів (листки) та кластерів доменів (гілки). Потрібно отримати загальну вартість хостингу без перевірки типу кожного елемента.
 * Анти-приклад: Перевірки `if (node instanceof Server) ... else if (node instanceof Cluster)` для рекурсивного підрахунку витрат.
 */

interface WebComponent {
    getMonthlyCost(): number;
    getName(): string;
}

// "Листок" дерева
class ServerNode implements WebComponent {
    constructor(private name: string, private cost: number) {}
    getName(): string { return this.name; }
    getMonthlyCost(): number { return this.cost; }
}

// "Гілка" дерева (Композит)
class DomainCluster implements WebComponent {
    private components: WebComponent[] = [];
    constructor(private name: string) {}

    add(component: WebComponent): void { this.components.push(component); }
    getName(): string { return this.name; }

    getMonthlyCost(): number {
        return this.components.reduce((total, comp) => total + comp.getMonthlyCost(), 0);
    }
}

export function testCompositeInfrastructure() {
    console.log("--- Composite (Web Hosting Infrastructure) ---");
    const dbServer = new ServerNode("DB Node 1", 50);
    const webServer = new ServerNode("Web Node 1", 30);

    const projectCluster = new DomainCluster("sh-projects.com");
    projectCluster.add(webServer);
    projectCluster.add(dbServer);

    const backupServer = new ServerNode("Backup Storage", 20);

    const globalInfrastructure = new DomainCluster("Global IT Infrastructure");
    globalInfrastructure.add(projectCluster);
    globalInfrastructure.add(backupServer);

    console.log(`Вартість ${projectCluster.getName()}: $${projectCluster.getMonthlyCost()}`);
    console.log(`Загальні витрати ${globalInfrastructure.getName()}: $${globalInfrastructure.getMonthlyCost()}\n`);
}