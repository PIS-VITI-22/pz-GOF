import { Observer } from './Observer';

export class Subject {
  // Список підписників
  private observers: Observer[] = [];
  // Приклад стану, що сповіщає підписників
  public state = 0;

  // Додає підписника
  attach(o: Observer): void {
    this.observers.push(o);
  }

  // Видаляє підписника
  detach(o: Observer): void {
    this.observers = this.observers.filter(x => x !== o);
  }

  // Повідомляє усіх підписників про зміну стану
  notify(): void {
    for (const o of this.observers) o.update(this);
  }
}