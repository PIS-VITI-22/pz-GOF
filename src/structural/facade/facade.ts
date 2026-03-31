import { SubsystemA } from './SubsystemA';
import { SubsystemB } from './SubsystemB';

export class Facade {
  private a: SubsystemA;
  private b: SubsystemB;

  constructor() {
    this.a = new SubsystemA();
    this.b = new SubsystemB();
  }

  operation(): string {
    const resA = this.a.operationA();
    const resB = this.b.operationB();
    return `Facade: combined -> ${resA}; ${resB}`;
  }
}
