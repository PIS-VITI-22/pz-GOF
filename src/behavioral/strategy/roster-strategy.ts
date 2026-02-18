// Інтерфейс стратегії
export interface RosterStrategy {
    generate(soldiers: string[]): string;
}

// Конкретні стратегії
export class RandomStrategy implements RosterStrategy {
    generate(soldiers: string[]): string {
        const randomSoldier = soldiers[Math.floor(Math.random() * soldiers.length)];
        return `🎲 Випадковий вибір: У наряд йде ${randomSoldier}`;
    }
}

export class FairStrategy implements RosterStrategy {
    generate(soldiers: string[]): string {
        // Логіка: беремо першого, хто давно не був (спрощено)
        return `⚖️ Справедливий вибір: У наряд йде ${soldiers[0]} (найдовше відпочивав)`;
    }
}

// Контекст
export class RosterContext {
    private strategy: RosterStrategy;

    constructor(strategy: RosterStrategy) {
        this.strategy = strategy;
    }

    public setStrategy(strategy: RosterStrategy) {
        this.strategy = strategy;
    }

    public createRoster(soldiers: string[]) {
        console.log(this.strategy.generate(soldiers));
    }
}