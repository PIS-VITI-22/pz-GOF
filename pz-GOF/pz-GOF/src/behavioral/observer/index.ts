export interface Observer {
  update(msg: string): void;
}

export class User implements Observer {
  constructor(private name: string) {}

  update(msg: string) {
    console.log(this.name + " got: " + msg);
  }
}

export class Subject {
  private observers: Observer[] = [];

  subscribe(o: Observer) {
    this.observers.push(o);
  }

  notify(msg: string) {
    this.observers.forEach(o => o.update(msg));
  }
}