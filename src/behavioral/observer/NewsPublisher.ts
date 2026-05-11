export interface Subscriber {
    update(message: string): void;
}

export class NewsPublisher {
    private subscribers: Subscriber[] = [];

    subscribe(subscriber: Subscriber): void {
        this.subscribers.push(subscriber);
    }

    unsubscribe(subscriber: Subscriber): void {
        this.subscribers = this.subscribers.filter((item) => item !== subscriber);
    }

    publish(message: string): void {
        this.subscribers.forEach((subscriber) => subscriber.update(message));
    }
}

export class ConcreteSubscriber implements Subscriber {
    constructor(private name: string) { }

    update(message: string): void {
        console.log(`${this.name} отримав повідомлення: ${message}`);
    }
}

export function runObserverDemo(): void {
    const publisher = new NewsPublisher();
    const alice = new ConcreteSubscriber('Alice');
    const bob = new ConcreteSubscriber('Bob');

    publisher.subscribe(alice);
    publisher.subscribe(bob);
    publisher.publish('Новина: новий випуск курсу доступний.');
    publisher.unsubscribe(bob);
    publisher.publish('Оновлення: зміни в розкладі.');
}
