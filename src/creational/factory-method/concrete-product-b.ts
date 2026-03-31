import { Product } from './product';

export class ConcreteProductB implements Product {
  operation(): string {
    return 'Result of ConcreteProductB';
  }
}