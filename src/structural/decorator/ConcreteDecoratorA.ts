import { Decorator } from './Decorator';

export class ConcreteDecoratorA extends Decorator {
  operation(): string {
    return `Decorated(A, ${super.operation()})`;
  }
}
