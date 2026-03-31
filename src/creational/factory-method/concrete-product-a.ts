import { Product } from './product';

export class ConcreteProductA implements Product {
  operation(): string {
    return 'Result of ConcreteProductA';
  }
}