import { Product } from './Product';
import { ConcreteProductA } from './ConcreteProductA';
import { ConcreteProductB } from './ConcreteProductB';

export class Creator {
  create(type: 'A' | 'B'): Product {
    if (type === 'A') return new ConcreteProductA();
    return new ConcreteProductB();
  }
}
