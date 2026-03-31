import { Builder } from './builder';
import { Product } from './product';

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

  producePartC(): void {
    this.product.parts.push('PartC');
  }

  producePartD(): void {
    this.product.parts.push('PartD');
  }

  producePartF(): void {
    this.product.parts.push('PartF');
  }

  getProduct(): Product {
    const result = this.product;
    this.reset();
    return result;
  }
}