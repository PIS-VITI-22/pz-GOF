import { Observer } from './observer';

export class ConcreteObserver implements Observer {
  constructor(private name: string) {}

  update(message: string): void {
    console.log(`${this.name} отримав: ${message}`);
  }
}