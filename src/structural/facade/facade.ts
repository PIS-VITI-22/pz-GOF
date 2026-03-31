import { SubsystemA } from './subsystem-a';
import { SubsystemB } from './subsystem-b';

export class Facade {
  private subsystemA: SubsystemA;
  private subsystemB: SubsystemB;

  constructor() {
    this.subsystemA = new SubsystemA();
    this.subsystemB = new SubsystemB();
  }

  operation(): string {
    const result = [];
    result.push('Facade: виконує операції...');
    result.push(this.subsystemA.operationA());
    result.push(this.subsystemB.operationB());
    return result.join('\n');
  }
}