import { Product } from './product';

export abstract class Creator {
  abstract factoryMethod(type: 'A' | 'B'): Product;

  someOperation(type: 'A' | 'B'): string {
    const product = this.factoryMethod(type);
    return `Creator: Working with ${product.operation()}`;
  }
}