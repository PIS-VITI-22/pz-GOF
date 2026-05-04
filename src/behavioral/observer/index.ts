export interface Observer {
  update(data: string): void;
}

export class User implements Observer {
  constructor(private name: string) {}

  update(data: string) {
    console.log(`${this.name} отримав: ${data}`);
  }
}

export class Subject {
  private observers: Observer[] = [];

  subscribe(obs: Observer) {
    this.observers.push(obs);
  }

  notify(data: string) {
    this.observers.forEach(o => o.update(data));
  }
}