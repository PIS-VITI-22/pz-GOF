import { Observer } from './Observer';
import { Subject } from './Subject';
export class ConcreteObserver implements Observer {
  private name: string;
  constructor(name: string) {
    this.name = name;
  }
  // При отриманні оновлення виводимо стан Subject
  update(subject: Subject): void {
    console.log(`${this.name} received state: ${subject.state}`);
  }
}