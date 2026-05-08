import { IObserver } from './IObserver';

export class CarAlarm {
  private observers: IObserver[] = [];

  subscribe(observer: IObserver): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: IObserver): void {
    this.observers = this.observers.filter(o => o !== observer);
  }

  trigger(event: string): void {
    console.log(`[CarAlarm] Event: ${event}`);
    this.observers.forEach(o => o.update(event));
  }
}
