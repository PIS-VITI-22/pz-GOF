// Observer

interface Observer {
  update(message: string): void;
}

class Subscriber implements Observer {
  constructor(private name: string) {}

  update(message: string): void {
    console.log(`${this.name} received: ${message}`);
  }
}

class Publisher {
  private observers: Observer[] = [];

  subscribe(observer: Observer) {
    this.observers.push(observer);
  }

  notify(message: string) {
    this.observers.forEach(o => o.update(message));
  }
}

export function runObserver() {
  const publisher = new Publisher();

  const user1 = new Subscriber("Alex");
  const user2 = new Subscriber("Maria");

  publisher.subscribe(user1);
  publisher.subscribe(user2);

  publisher.notify("New lesson available!");
}
