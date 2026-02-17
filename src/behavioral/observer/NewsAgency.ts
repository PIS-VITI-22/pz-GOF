interface Observer {
    update(news: string): void;
}

export class NewsSubscriber implements Observer {
    private name: string;
    constructor(name: string) { this.name = name; }

    update(news: string): void {
        console.log(`${this.name} received news: ${news}`);
    }
}

export class NewsAgency {
    private observers: Observer[] = [];

    public attach(observer: Observer): void {
        this.observers.push(observer);
    }

    public detach(observer: Observer): void {
        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    public notify(news: string): void {
        console.log(`Broadcasting news: "${news}"`);
        for (const observer of this.observers) {
            observer.update(news);
        }
    }
}