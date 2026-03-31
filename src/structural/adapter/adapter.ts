import { Target } from './target';
import { Adaptee } from './adaptee';

export class Adapter implements Target {
  private adaptee: Adaptee;

  constructor(adaptee: Adaptee) {
    this.adaptee = adaptee;
  }

  request(): string {
    const result = this.adaptee.specificRequest();
    return `Adapter: переведено до потрібного стандарту (${result})`;
  }
}