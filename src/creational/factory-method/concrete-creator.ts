import { Creator } from './creator';
import { Product } from './product';
import { ConcreteProductA } from './concrete-product-a';
import { ConcreteProductB } from './concrete-product-b';

export class ConcreteCreator extends Creator {
  factoryMethod(type: 'A' | 'B'): Product {
    if (type === 'A') return new ConcreteProductA();
    return new ConcreteProductB();
  }
}