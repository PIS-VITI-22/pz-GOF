import { Subject } from './subject';
import { Observer } from './observer';

export class ConcreteSubject implements Subject {
  private observers: Set<Observer> = new Set();

  attach(observer: Observer): void {
    this.observers.add(observer);
  }

  detach(observer: Observer): void {
    this.observers.delete(observer);
  }

  notify(message: string): void {
    for (const observer of this.observers) {
      observer.update(message);
    }
  }

  businessLogic(): void {
    this.notify('Subject: стан змінився');
  }
}