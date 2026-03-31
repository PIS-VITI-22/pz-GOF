import { Product } from './Product';
import { Builder } from './Builder';

export class ConcreteBuilder implements Builder {
  private product: Product;

  constructor() {
    this.product = new Product();
  }

  reset(): void {
    this.product = new Product();
  }

  producePartA(): void {
    this.product.parts.push('PartA');
  }

  producePartB(): void {
    this.product.parts.push('PartB');
  }

  getProduct(): Product {
    const result = this.product;
    this.reset();
    return result;
  }
}
